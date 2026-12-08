import { strToU8, zipSync } from "fflate";
import { describe, expect, it } from "vitest";

import { checkMessage, highlight } from "@/lib/kumis-check";
import { emailToText, fileKind, htmlToText, officeToText } from "@/lib/kumis-files";
import { analyzeLink, findLinks, findPhones } from "@/lib/kumis-links";

describe("Күміс check: links", () => {
  it("trusts official sites and their subdomains", () => {
    expect(analyzeLink("https://post.kz/tracking").verdict).toBe("official");
    expect(analyzeLink("track.post.kz").verdict).toBe("official");
    expect(analyzeLink("https://kaspi.kz").reasons).toEqual([]);
  });

  it("names the real site behind a fake one", () => {
    expect(analyzeLink("kazpost-dostavka.top")).toMatchObject({
      verdict: "suspicious",
      reasons: ["brand", "zone"],
      real: "post.kz",
    });
    expect(analyzeLink("https://kaspl.kz/bonus")).toMatchObject({
      reasons: ["lookalike"],
      real: "kaspi.kz",
    });
    expect(analyzeLink("egov-kz.com").real).toBe("egov.kz");
  });

  it("sees hidden addresses", () => {
    expect(analyzeLink("bit.ly/3abc").reasons).toContain("shortener");
    expect(analyzeLink("http://185.22.10.4/pay").reasons).toEqual(["ip", "insecure"]);
    expect(analyzeLink("https://kaspi.kz@evil.top/login").reasons).toContain("userinfo");
    expect(analyzeLink("https://kаspi.kz").reasons).toContain("mixedScript");
    expect(analyzeLink("https://xn--80ak6aa92e.com").reasons).toContain("punycode");
    expect(analyzeLink("example.org").verdict).toBe("unknown");
  });

  it("finds links in running text without catching ordinary words", () => {
    expect(
      findLinks("Оплатите на kazpost-dostavka.top, иначе вернём. И т.д.").map((link) => link.url),
    ).toEqual(["kazpost-dostavka.top"]);
    expect(findLinks("Пишите на info@kaspi.kz")).toEqual([]);
  });
});

describe("Күміс check: phones", () => {
  it("tells Kazakhstan numbers from others", () => {
    expect(
      findPhones("Звоните +7 701 123 45 67 или 8 (727) 250-11-22").map((phone) => phone.country),
    ).toEqual(["kz", "kz"]);
    expect(findPhones("Перезвоните +7 912 345-67-89")[0]?.country).toBe("ru");
    expect(findPhones("WhatsApp +998 90 123 45 67")[0]).toMatchObject({
      country: "foreign",
      code: "998",
    });
    expect(findPhones("Карта 4400 4301 2345 6789, сумма 30 000")).toEqual([]);
  });
});

describe("Күміс check: result", () => {
  it("adds the link and phone signs, the guide topic and the marked fragments", () => {
    const text =
      "Казпочта: посылка задержана. Оплатите доставку на kazpost-dostavka.top, звоните +998 90 123 45 67";
    const result = checkMessage(text);
    expect(result.flags).toEqual(
      expect.arrayContaining(["fakeLink", "link", "foreignNumber", "transfer"]),
    );
    expect(result.verdict).toBe("likely");
    expect(result.topics[0]).toBe("post");
    const marked = highlight(text, result.marks)
      .filter((piece) => piece.marked)
      .map((piece) => piece.text);
    expect(marked).toEqual(expect.arrayContaining(["kazpost-dostavka.top", "+998 90 123 45 67"]));
    expect(
      highlight(text, result.marks)
        .map((piece) => piece.text)
        .join(""),
    ).toBe(text);
  });

  it("does not mark an official link as a fake", () => {
    const result = checkMessage("Трек-номер можно проверить на post.kz");
    expect(result.flags).not.toContain("fakeLink");
    expect(result.links[0]?.verdict).toBe("official");
  });
});

describe("Күміс check: files", () => {
  it("knows which files it can read", () => {
    expect(fileKind({ name: "IMG_1.HEIC", type: "" })).toBe("heic");
    expect(fileKind({ name: "скрин.png", type: "image/png" })).toBe("image");
    expect(fileKind({ name: "письмо.eml", type: "" })).toBe("email");
    expect(fileKind({ name: "old.doc", type: "" })).toBe("oldOffice");
    expect(fileKind({ name: "a.zip", type: "application/zip" })).toBe("unsupported");
  });

  it("reads Word text and the links hidden behind it", () => {
    const docx = zipSync({
      "word/document.xml": strToU8(
        "<w:document><w:body><w:p><w:r><w:t>Оплатите доставку</w:t></w:r></w:p><w:p><w:r><w:t>по ссылке &amp; быстро</w:t></w:r></w:p></w:body></w:document>",
      ),
      "word/_rels/document.xml.rels": strToU8(
        '<Relationships><Relationship Id="r1" Target="https://kazpost-pay.top/x" TargetMode="External"/></Relationships>',
      ),
    });
    const { text, links } = officeToText(docx, "docx");
    expect(text.trim()).toBe("Оплатите доставку\nпо ссылке & быстро");
    expect(links).toEqual(["https://kazpost-pay.top/x"]);
  });

  it("reads PowerPoint slides in order", () => {
    const pptx = zipSync({
      "ppt/slides/slide2.xml": strToU8("<p:sld><a:p><a:r><a:t>Второй</a:t></a:r></a:p></p:sld>"),
      "ppt/slides/slide1.xml": strToU8("<p:sld><a:p><a:r><a:t>Первый</a:t></a:r></a:p></p:sld>"),
    });
    expect(officeToText(pptx, "pptx").text.trim().split(/\s+/)).toEqual(["Первый", "Второй"]);
  });

  it("keeps the real address of an HTML link", () => {
    const { text, links } = htmlToText(
      '<style>p{}</style><p>Ваш <a href="https://kaspi-bonus.top/?a=1&amp;b=2">kaspi.kz</a> бонус</p>',
    );
    expect(text.trim()).toBe("Ваш kaspi.kz бонус");
    expect(links).toEqual(["https://kaspi-bonus.top/?a=1&b=2"]);
  });

  it("decodes an email with an encoded subject, base64 text and an HTML part", () => {
    const base64 = Buffer.from(
      "Ваша карта заблокирована. Продиктуйте код из СМС.",
      "utf-8",
    ).toString("base64");
    const subject = Buffer.from("Служба безопасности", "utf-8").toString("base64");
    const eml = [
      "From: Bank <alert@bank-kz.top>",
      `Subject: =?utf-8?B?${subject}?=`,
      'Content-Type: multipart/alternative; boundary="b1"',
      "",
      "--b1",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: base64",
      "",
      base64,
      "--b1",
      "Content-Type: text/html; charset=utf-8",
      "Content-Transfer-Encoding: quoted-printable",
      "",
      '<a href=3D"https://bank-kz.top/unlock">=D0=92=D0=BE=D0=B9=D1=82=D0=B8</a>',
      "--b1--",
    ].join("\r\n");
    const { text, links } = emailToText(eml);
    expect(text).toContain("Subject: Служба безопасности");
    expect(text).toContain("Продиктуйте код из СМС");
    expect(links).toEqual(["https://bank-kz.top/unlock"]);
  });
});
