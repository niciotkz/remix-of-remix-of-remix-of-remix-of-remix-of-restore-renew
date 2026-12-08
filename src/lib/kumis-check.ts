// The message check of the Күміс университет guide. It runs in the browser on the signs the
// guide teaches, so the text never leaves the page and the check works offline.
// Patterns cover every site language — Russian, Kazakh, English, Uzbek (Latin script, with any of
// the apostrophes people type: ʻ ʼ ' ‘ ’) and Kyrgyz — whatever the site language is. `\b` does not
// see Cyrillic as letters, so word edges are written as (?<!\p{L}) and (?!\p{L}).
import {
  analyzeLink,
  findLinks,
  findPhones,
  type LinkReport,
  type PhoneReport,
} from "./kumis-links";

export const flagIds = [
  "code",
  "card",
  "transfer",
  "urgency",
  "secrecy",
  "fakeLink",
  "link",
  "prize",
  "authority",
  "relative",
  "documents",
  "courier",
  "remoteApp",
  "foreignNumber",
] as const;
export type Flag = (typeof flagIds)[number];

type Pattern = { re: RegExp; weight: number };

// One pattern per sign, built from the words of each language.
const sign = (...parts: string[]) => new RegExp(parts.join("|"), "iu");
// An Uzbek apostrophe in any of its spellings, or none.
const q = "[ʻʼ'‘’`]?";

// Signs found by words. fakeLink and foreignNumber come from the link and phone analysis.
const patterns: Partial<Record<Flag, Pattern>> = {
  code: {
    re: sign(
      "код\\p{L}*\\s+(из|в|подтвержд|с)|(смс|sms)[\\s-]*(код|kod)|продиктуй|парол|cvv|cvc|три цифры|пин[\\s-]?код|(?<!\\p{L})pin(?!\\p{L})",
      "растау код|құпиясөз|кодты (айт|жібер|енгіз)|кодын|(пришли|перешли|отправь) код",
      "sms code|verification code|one-time (pass)?code|confirmation code|security code|password|three digits",
      `kodni (ayting|ayt|yuboring|kiriting)|tasdiqlash kodi|parol`,
      "кодду (айт|жибер|киргиз)|ырастоо коду|сырсөз",
    ),
    weight: 3,
  },
  card: {
    re: sign(
      "(номер|данн\\p{L}*|реквизит\\p{L}*)\\s+(вашей\\s+)?карт|карт\\p{L}*\\s+(деректер|нөмір|маалымат|номер)|оборот\\p{L}* карты|картаның артындағы",
      "card (details|number|data)|details of your card|expiry date",
      `karta\\p{L}*\\s+(ma${q}lumot|raqam)`,
    ),
    weight: 3,
  },
  transfer: {
    re: sign(
      "переве(ди|дите|сти)|перевод\\p{L}*\\s+на|предоплат|оплат(ите|и)(?!\\p{L})|залог|комисси|госпошлин|(безопасн|защищ[её]нн)\\p{L}* сч[её]т",
      "аудар(ыңыз|ып|шы)|төле(ңіз|ші)|алдын ала төлем|кепілақы|қауіпсіз шот",
      "(?<!\\p{L})(transfer|pay|payment|prepay\\p{L}*|deposit|fee)(?!\\p{L})|send (the )?money",
      `to${q}la(ng|sh|ing)|o${q}tkaz(ing|ib|ish)|to${q}lov|komissiya|garov`,
      "төлөңүз|төлөп бер|которуңуз|акча котор|төлөм|алдын ала төлөм|күрөө",
    ),
    weight: 2,
  },
  urgency: {
    re: sign(
      "срочно|немедленно|последний день|в течение \\d+|только сегодня|иначе|будет (отключ|заблокир|списан)|заблокир",
      "шұғыл|тез арада|соңғы күн|тек бүгін|әйтпесе|бұғатта",
      "urgent|immediately|right now|today only|last day|within \\d+ (hours?|minutes?)|or (it|your \\p{L}+) will be|will be (blocked|suspended|returned|charged|cancell?ed|disconnected)|otherwise",
      `shoshilinch|zudlik bilan|darhol|faqat bugun|bugun oxirgi|aks holda|bloklanadi|o${q}chiriladi`,
      "шашылыш|тезинен|дароо|бүгүн гана|акыркы күн|антпесе|бөгөттөлөт|өчүрүлөт",
    ),
    weight: 1,
  },
  secrecy: {
    re: sign(
      "никому не (говор|сообщ|рассказ)|не (говорите|звоните|сообщайте) (родн|близк|никому|в банк)|это секрет",
      "ешкімге айтпа|туыстарға (айтпа|хабарласпа)",
      "don[’']?t tell anyone|do not tell (anyone|your)|keep (this|it) (a )?secret|don[’']?t call (your|the) bank",
      "hech kimga aytma|sir saqla",
      "эч кимге айтпа|сыр сакта",
    ),
    weight: 2,
  },
  prize: {
    re: sign(
      "выиграл|(?<!\\p{L})приз|розыгрыш|компенсаци|вам положен|гарантирован\\p{L}* доход|без риска|\\d+\\s?% (в|за) (месяц|день)",
      "ұтып ал|сыйлық|өтемақы|кепілді табыс|тәуекелсіз",
      "you(?:[’']ve| have)? won|(?<!\\p{L})prize|giveaway|compensation|guaranteed (income|return|profit)|risk[- ]free|\\d+\\s?% (a|per) (month|day)",
      `yutib oldingiz|yutuq|sovg${q}a|kompensatsiya|kafolatlangan daromad|xatarsiz`,
      "утуп алдыңыз|утуш|байге|сыйлык|компенсация|кепилденген киреше|тобокелдиксиз",
    ),
    weight: 2,
  },
  authority: {
    re: sign(
      "служб\\p{L}* безопасности|следовател|полици|милици|прокуратур|соцзащит|пенсионн\\p{L}* фонд|казпочт|қазпошта|(?<!\\p{L})оператор|поддержк",
      "қауіпсіздік қызметі|тергеуші",
      "security (service|department|team)|(?<!\\p{L})police|investigator|prosecutor|(?<!\\p{L})operator|support (team|service)|kazpost|tax (office|service)",
      "xavfsizlik xizmati|politsiya|tergovchi|prokuratura|qazpochta|qazpost",
      "коопсуздук кызматы|тергөөчү|казпочта",
    ),
    weight: 1,
  },
  relative: {
    re: sign(
      "(?<!\\p{L})(мам|пап|бабуш|дедуш|сынок|внук|апа|әже|ата|балаң|уулум|кызым|небере)\\p{L}*[\\s\\S]{0,80}(авари|в беде|беда|задерж|больниц|апат|қиындық|аурухана|кырсык|кыйын абал|оорукана|кармалды)",
      "сбил\\p{L}* человека|адамды қағып|адамды сүзүп",
      "(?<!\\p{L})(mom|mum|mother|dad|father|grandma|granny|grandpa|son|grandson|daughter)(?!\\p{L})[\\s\\S]{0,80}(accident|in trouble|arrested|police station|hospital)",
      `(?<!\\p{L})(ona|oyi|ota|dada|buvi|bobo|o${q}g${q}lim|qizim|nevara)\\p{L}*[\\s\\S]{0,80}(avariya|baxtsiz hodisa|qiyin ahvol|kasalxona|qamoq|ushlab)`,
    ),
    weight: 3,
  },
  documents: {
    re: sign(
      "паспорт|удостоверени|селфи с|фото документ|жеке куәлік|құжаттардың суретін|(?<!\\p{L})(эцп|эцқ|эцк)(?!\\p{L})",
      "passport|(?<!\\p{L})ID card|identity card|selfie with|photo of (your|the) (ID|documents|passport)",
      "pasport|shaxsiy guvohnoma|ID[- ]karta|hujjat\\p{L}* surat|(?<!\\p{L})eri(?!\\p{L})",
      "жеке күбөлүк|ID[- ]карта|документтерди?н сүрөт",
    ),
    weight: 2,
  },
  courier: {
    re: sign(
      "(курьер|водител|айдоочу)\\p{L}*[\\s\\S]{0,60}(деньг|наличн|ақша|акча|накталай)|(деньг|наличн|ақша|акча|накталай)\\p{L}*[\\s\\S]{0,60}(курьер|водител|жүргізуші|айдоочу)",
      "отдайте деньги|передайте (деньги|наличные)",
      "(courier|driver)[\\s\\S]{0,60}(money|cash)|(money|cash)[\\s\\S]{0,60}(courier|driver)|hand (over )?the (money|cash)",
      "(kuryer|haydovchi)\\p{L}*[\\s\\S]{0,60}(pul|naqd)|(pul|naqd)\\p{L}*[\\s\\S]{0,60}(kuryer|haydovchi)",
    ),
    weight: 2,
  },
  remoteApp: {
    re: sign(
      "anydesk|rustdesk|teamviewer|rudesktop|(установите|скачайте) (приложение|программу)|қосымша(ны)? орнатыңыз",
      "install (the |this |an |our )?app|download (the |this |our )?app|screen ?shar",
      `ilova\\p{L}* o${q}rnat|dastur\\p{L}* o${q}rnat|yuklab oling`,
      "тиркеме\\p{L}* орнот|колдонмо\\p{L}* орнот|программа\\p{L}* орнот",
    ),
    weight: 3,
  },
};

const weights: Record<"fakeLink" | "link" | "foreignNumber", number> = {
  fakeLink: 3,
  link: 1,
  foreignNumber: 1,
};

// Words that point to a topic of the guide, so the reader can open the matching page.
const topic = (...parts: string[]) => new RegExp(parts.join("|"), "giu");
const topicWords: Record<string, RegExp> = {
  post: topic(
    "посылк|казпочт|қазпошта|сәлемдеме|трек|доставк|жеткізу",
    "parcel|package|delivery",
    `posilka|jo${q}natma|yetkazib`,
    "жеткирүү|кампа",
  ),
  "bank-call": topic(
    "банк|служб\\p{L}* безопасности|қауіпсіздік қызметі|карт\\p{L}* (заблок|бұғат)",
    "(?<!\\p{L})bank|security service|xavfsizlik xizmati|коопсуздук кызматы",
  ),
  relative: topic(
    "авари|в беде|сбил|апат|қиындыққа|следовател|тергеуші",
    "accident|in trouble|avariya|baxtsiz hodisa|кырсык|кыйын абал|тергөөчү",
  ),
  social: topic(
    "пенси|соцзащит|соцфонд|зейнетақы|1414|выплат|төлемақы",
    "pension|social (fund|security)|pensiya|nafaqa|социалдык",
  ),
  "online-shop": topic(
    "магазин|скидк|акци|дүкен|жеңілдік",
    "(?<!\\p{L})shop|store|discount|(?<!\\p{L})sale(?!\\p{L})",
    `do${q}kon|chegirma|дүкөн|арзандатуу`,
  ),
  messenger: topic(
    "whatsapp|telegram|ватсап|голосу|проголосу|дауыс бер",
    "(?<!\\p{L})vote|ovoz ber|добуш бер",
  ),
  investment: topic(
    "инвест|крипт|доход|заработ|табыс|биткоин",
    "invest|crypto|income|profit|daromad|foyda|киреше|пайда",
  ),
  loan: topic("кредит|займ|микрозайм|несие", "(?<!\\p{L})loan|kredit|насыя"),
  medicine: topic(
    "анализ|врач|поликлиник|медосмотр|дәрігер|емхана|(?<!\\p{L})бад(?!\\p{L})",
    "doctor|clinic|test results|shifokor|poliklinika|tahlil|дарыгер",
  ),
  yandex: topic("яндекс|yandex"),
  "phone-number": topic(
    "оператор|номер будет|отключ\\p{L}* номер|нөміріңіз|сим-?карт",
    "(?<!\\p{L})operator|number will be|sim[- ]card|raqamingiz|номериңиз",
  ),
  vacancies: topic(
    "ваканси|работа на дому|работ[уа] курьер|собеседовани|жұмыс|бос орын",
    "vacanc|job offer|work from home|vakansiya|uydan ishlash|ishga olish|иш орду|үйдөн иштөө",
  ),
  "social-media": topic(
    "instagram|инстаграм|розыгрыш|ұтыс|одноклассник",
    "giveaway|ijtimoiy tarmoq|социалдык тармак",
  ),
  door: topic(
    "газов|счётчик|счетчик|газшы|есептегіш",
    "gas (service|check)|(?<!\\p{L})meter|gaz xizmati|hisoblagich|газ кызматы|эсептегич",
  ),
};

export type Verdict = "likely" | "careful" | "none";
export type CheckResult = {
  flags: Flag[];
  verdict: Verdict;
  links: LinkReport[];
  phones: PhoneReport[];
  topics: string[];
  marks: { start: number; end: number }[];
};

export function checkMessage(text: string): CheckResult {
  const links = findLinks(text).map(({ url, index }) => ({ ...analyzeLink(url), index }));
  const phones = findPhones(text);
  const found = new Set<Flag>();
  for (const id of flagIds) if (patterns[id]?.re.test(text)) found.add(id);
  if (links.length) found.add("link");
  if (links.some((link) => link.verdict === "suspicious")) found.add("fakeLink");
  if (phones.some((phone) => phone.country !== "kz")) found.add("foreignNumber");
  const flags = flagIds.filter((id) => found.has(id));
  const score = flags.reduce(
    (sum, id) => sum + (patterns[id]?.weight ?? weights[id as keyof typeof weights]),
    0,
  );

  const topics = Object.entries(topicWords)
    .map(([id, re]) => [id, [...text.matchAll(re)].length] as const)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([id]) => id);

  // The fragments that raised a sign, for the highlighted copy of the message.
  const spans: { start: number; end: number }[] = [];
  for (const id of flags) {
    const pattern = patterns[id];
    if (!pattern) continue;
    for (const match of text.matchAll(new RegExp(pattern.re.source, `${pattern.re.flags}g`))) {
      if (match[0]) spans.push({ start: match.index, end: match.index + match[0].length });
    }
  }
  for (const link of links) {
    if (link.verdict !== "official")
      spans.push({ start: link.index, end: link.index + link.url.length });
  }
  for (const phone of phones) {
    if (phone.country !== "kz") spans.push({ start: phone.index, end: phone.index + phone.length });
  }
  spans.sort((a, b) => a.start - b.start);
  const marks: { start: number; end: number }[] = [];
  for (const span of spans) {
    const last = marks[marks.length - 1];
    if (last && span.start <= last.end) last.end = Math.max(last.end, span.end);
    else marks.push({ ...span });
  }

  return {
    flags,
    verdict: score >= 4 ? "likely" : score >= 1 ? "careful" : "none",
    links: links.map(({ index: _index, ...link }) => link),
    phones: phones.map(({ index: _index, length: _length, ...phone }) => phone),
    topics,
    marks,
  };
}

// Splits the text into plain and marked pieces for display.
export function highlight(text: string, marks: { start: number; end: number }[]) {
  const pieces: { text: string; marked: boolean }[] = [];
  let at = 0;
  for (const mark of marks) {
    if (mark.start > at) pieces.push({ text: text.slice(at, mark.start), marked: false });
    pieces.push({ text: text.slice(mark.start, mark.end), marked: true });
    at = mark.end;
  }
  if (at < text.length) pieces.push({ text: text.slice(at), marked: false });
  return pieces;
}
