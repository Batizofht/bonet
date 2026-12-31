import type { ServiceContent } from "./types";
import { BUSINESS_REGISTRATION } from "./business-registration";
import { INVESTMENT } from "./investment";
import { WORK_PERMITS } from "./work-permits";
import { EMPLOYER_OF_RECORD } from "./employer-of-record";
import { HR } from "./hr";
import { CONSULTING } from "./consulting";
import { RELOCATION } from "./relocation";
import { EXECUTIVE_TRAVEL } from "./executive-travel";
import { isPendingReview } from "@/lib/review";

/** Every service page, in the order shown on /services. Pages still in review are left out. */
export const SERVICES: ServiceContent[] = [
  BUSINESS_REGISTRATION,
  INVESTMENT,
  WORK_PERMITS,
  EMPLOYER_OF_RECORD,
  HR,
  CONSULTING,
  RELOCATION,
  EXECUTIVE_TRAVEL,
].filter((s) => !isPendingReview(s.path));
