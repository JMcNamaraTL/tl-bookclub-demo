import { HookCard } from "@/app/components/HookCard";
import type { Hook } from "@/app/types/hook";
import hooksData from "@/data/hooks.json";

const hooks = hooksData as Hook[];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            HookHub
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            A curated directory of open-source Claude Code hooks
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hooks.map((hook) => (
            <HookCard key={hook.repoUrl} hook={hook} />
          ))}
        </div>
      </main>
    </div>
  );
}
