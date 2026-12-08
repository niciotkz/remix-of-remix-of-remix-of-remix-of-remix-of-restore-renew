import { describe, expect, it } from "vitest";
import { lockTab, siteGate } from "@/lib/site-gate";

const env = { SITE_PASSWORD: "класс-42" };

describe("site gate", () => {
  it("is open when no password is set", async () => {
    expect(await siteGate(new Request("https://x.dev/course"), {})).toBeNull();
  });

  it("shows the password page, rejects a wrong password and admits the right one", async () => {
    const page = await siteGate(new Request("https://x.dev/course?a=1"), env);
    expect(page?.status).toBe(401);
    expect(await page?.text()).toContain('value="/course?a=1"');

    const post = (password: string) =>
      siteGate(
        new Request("https://x.dev/__gate", {
          method: "POST",
          body: new URLSearchParams({ password, next: "/course" }),
        }),
        env,
      );
    expect((await post("нет"))?.status).toBe(401);

    const ok = await post("класс-42");
    expect(ok?.status).toBe(200);
    expect(await ok?.text()).toContain('location.replace("/course")');
    expect(ok?.headers.get("set-cookie")).not.toContain("Max-Age");
    const cookie = ok?.headers.get("set-cookie")?.split(";")[0] ?? "";

    const after = await siteGate(new Request("https://x.dev/course", { headers: { cookie } }), env);
    expect(after).toBeNull();
    const rpc = await siteGate(new Request("https://x.dev/_rpc", { method: "POST" }), env);
    expect(rpc?.status).toBe(401);
  });

  it("makes every page check its own tab", async () => {
    const page = new Response("<html><head><title>x</title></head></html>", {
      headers: { "content-type": "text/html" },
    });
    const locked = await (await lockTab(page, env)).text();
    expect(locked).toMatch(/^<html><head><script>.*sessionStorage.*__gate/);
    const open = new Response("<html><head></head></html>", { headers: { "content-type": "text/html" } });
    expect(await (await lockTab(open, {})).text()).not.toContain("<script>");
    const gate = await siteGate(new Request("https://x.dev/__gate?next=/teach"), env);
    expect(await gate?.text()).toContain('value="/teach"');

    const english = await siteGate(
      new Request("https://x.dev/teach", { headers: { cookie: "course-locale=en" } }),
      env,
    );
    expect(await english?.text()).toContain("Enter the password");
    const kyrgyz = await siteGate(
      new Request("https://x.dev/teach", { headers: { "accept-language": "ky-KG,ky;q=0.9" } }),
      env,
    );
    expect(await kyrgyz?.text()).toContain('lang="ky"');
    const first = await siteGate(new Request("https://x.dev/teach"), env);
    expect(await first?.text()).toContain("Введите пароль · Құпиясөзді енгізіңіз");
  });
});
