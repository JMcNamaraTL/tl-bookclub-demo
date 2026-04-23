import type { Hook, HookCategory } from "@/app/types/hook";

const categoryStyles: Record<HookCategory, string> = {
  Safety: "bg-rose-100 text-rose-700",
  Automation: "bg-blue-100 text-blue-700",
  Observability: "bg-purple-100 text-purple-700",
  Notification: "bg-amber-100 text-amber-700",
  Validation: "bg-green-100 text-green-700",
  "Control Flow": "bg-indigo-100 text-indigo-700",
};

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyles[hook.category]}`}
        >
          {hook.category}
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-600">
          {hook.event}
        </span>
      </div>

      <div>
        <h2 className="font-semibold text-zinc-900">{hook.name}</h2>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
          {hook.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="text-sm text-zinc-400">@{hook.author}</span>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}
