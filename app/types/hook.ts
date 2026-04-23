export type HookCategory =
  | "Safety"
  | "Automation"
  | "Observability"
  | "Notification"
  | "Validation"
  | "Control Flow";

export type Hook = {
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  author: string;
  event: string;
};
