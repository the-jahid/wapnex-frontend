import type { PostContent } from "@/app/(main)/blog/_parts/parts";
import type { PostNg } from "@/lib/blog-ng";
import { beauty } from "./beauty";
import { food } from "./food";
import { property } from "./property";
import { schools } from "./schools";
import { vendors } from "./vendors";

export const contents: Record<PostNg["slug"], PostContent> = {
  "how-much-does-chowdeck-charge-vendors": food,
  "how-to-know-fake-alert-whatsapp-vendors": vendors,
  "agency-and-agreement-fees-in-lagos": property,
  "school-resumption-and-fees-reminder-messages": schools,
  "makeup-artist-booking-policy-nigeria": beauty,
};
