import type { PostContent } from "@/app/(main)/blog/_parts/parts";

export { CopyText } from "@/app/(main)/blog/_parts/copy-text";
export { Chat, Note, Path, Steps, Table, TryFree, type PostContent } from "@/app/(main)/blog/_parts/parts";

/** The guide's answer again in Nigerian Pidgin, as its last section. */
export const inPidgin = (text: string): PostContent["sections"][number] => ({
  id: "pidgin",
  title: "The short answer in Pidgin",
  content: <p lang="pcm">{text}</p>,
});
