import { adminApi } from "./admin";
import { assignmentsApi } from "./assignments";
import { assistantApi } from "./assistant";
import { campusApi } from "./campus";
import { gradebookApi } from "./gradebook";
import { libraryApi } from "./library";
import { workApi } from "./work";
import { authApi } from "./auth";
import { classesApi } from "./classes";
import { eventsApi } from "./events";
import { groupsApi } from "./groups";
import { learnApi } from "./learn";
import { socialApi } from "./social";
import { teachApi } from "./teach";

// Every call the pages can make, as "area.name". Each one declares who may call it.
export const api = {
  auth: authApi,
  learn: learnApi,
  assignments: assignmentsApi,
  groups: groupsApi,
  classes: classesApi,
  social: socialApi,
  teach: teachApi,
  admin: adminApi,
  campus: campusApi,
  work: workApi,
  gradebook: gradebookApi,
  assistant: assistantApi,
  library: libraryApi,
  events: eventsApi,
};

export type Api = typeof api;
