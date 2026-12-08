import type { Locale } from "@/lib/locale";

import { campus } from "./campus";
import { common } from "./common";
import { engineering } from "./engineering";
import { campus as enCampus } from "./en/campus";
import { common as enCommon } from "./en/common";
import { engineering as enEngineering } from "./en/engineering";
import { handin as enHandin } from "./en/handin";
import { kumis as enKumis } from "./en/kumis";
import { events as enEvents } from "./en/events";
import { landing as enLanding } from "./en/landing";
import { learn as enLearn } from "./en/learn";
import { teach as enTeach } from "./en/teach";
import { events } from "./events";
import { handin } from "./handin";
import { kumis } from "./kumis";
import { campus as kyCampus } from "./ky/campus";
import { common as kyCommon } from "./ky/common";
import { engineering as kyEngineering } from "./ky/engineering";
import { handin as kyHandin } from "./ky/handin";
import { kumis as kyKumis } from "./ky/kumis";
import { events as kyEvents } from "./ky/events";
import { landing as kyLanding } from "./ky/landing";
import { learn as kyLearn } from "./ky/learn";
import { teach as kyTeach } from "./ky/teach";
import { landing } from "./landing";
import { learn } from "./learn";
import { teach } from "./teach";
import { campus as uzCampus } from "./uz/campus";
import { common as uzCommon } from "./uz/common";
import { engineering as uzEngineering } from "./uz/engineering";
import { handin as uzHandin } from "./uz/handin";
import { kumis as uzKumis } from "./uz/kumis";
import { events as uzEvents } from "./uz/events";
import { landing as uzLanding } from "./uz/landing";
import { learn as uzLearn } from "./uz/learn";
import { teach as uzTeach } from "./uz/teach";

// Russian and Kazakh live side by side in each area file; English, Uzbek and Kyrgyz have a
// folder each, typed after the Russian objects, so a missing line fails the type check.
const strings = {
  ru: {
    ...common.ru,
    ...learn.ru,
    teach: teach.ru,
    landing: landing.ru,
    campus: campus.ru,
    handin: handin.ru,
    kumis: kumis.ru,
    events: events.ru,
    engineering: engineering.ru,
  },
  kk: {
    ...common.kk,
    ...learn.kk,
    teach: teach.kk,
    landing: landing.kk,
    campus: campus.kk,
    handin: handin.kk,
    kumis: kumis.kk,
    events: events.kk,
    engineering: engineering.kk,
  },
  en: {
    ...enCommon,
    ...enLearn,
    teach: enTeach,
    landing: enLanding,
    campus: enCampus,
    handin: enHandin,
    kumis: enKumis,
    events: enEvents,
    engineering: enEngineering,
  },
  uz: {
    ...uzCommon,
    ...uzLearn,
    teach: uzTeach,
    landing: uzLanding,
    campus: uzCampus,
    handin: uzHandin,
    kumis: uzKumis,
    events: uzEvents,
    engineering: uzEngineering,
  },
  ky: {
    ...kyCommon,
    ...kyLearn,
    teach: kyTeach,
    landing: kyLanding,
    campus: kyCampus,
    handin: kyHandin,
    kumis: kyKumis,
    events: kyEvents,
    engineering: kyEngineering,
  },
};

export type LmsStrings = (typeof strings)["ru"];

export const lmsStrings: Record<Locale, LmsStrings> = strings;
