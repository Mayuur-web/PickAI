"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Copy, Layers, Link2, Plus, Share2, Trash2, X } from "lucide-react";
import type { Tool } from "@/lib/types";
import { tools, toolBySlug } from "@/data/tools";
import { categoryName } from "@/data/categories";
import { cn, decodeShare, encodeShare, formatDate } from "@/lib/utils";
import { useAtlas } from "./providers";
import { ToolLogo } from "./tool-logo";

interface SharedStack {
  name: string;
  description: string;
  toolSlugs: string[];
}

export function StackBuilder() {
  const params = useSearchParams();
  const router = useRouter();
  const { ready, stacks, addStack, updateStack, removeStack } = useAtlas();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [pick, setPick] = useState("");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  const shareParam = params.get("share");
  const shared = useMemo(() => {
    if (!shareParam) return null;
    const data = decodeShare<SharedStack>(shareParam);
    if (!data || !Array.isArray(data.toolSlugs)) return null;
    const slugs = data.toolSlugs.filter((s) => typeof s === "string" && Boolean(toolBySlug[s]));
    return {
      name: String(data.name || "Shared stack"),
      description: String(data.description || ""),
      toolSlugs: slugs,
    };
  }, [shareParam]);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (stacks.length === 0) {
      setActiveId(null);
      return;
    }
    if (!activeId || !stacks.some((s) => s.id === activeId)) setActiveId(stacks[0].id);
  }, [ready, stacks, activeId]);

  const activeStack = stacks.find((s) => s.id === activeId) ?? null;
  const activeTools = activeStack
    ? activeStack.toolSlugs.map((s) => toolBySlug[s]).filter((t): t is Tool => Boolean(t))
    : [];
  const available = tools.filter((t) => !activeStack?.toolSlugs.includes(t.slug));
  const shareLink =
    origin && activeStack
      ? `${origin}/stacks?share=${encodeShare({
          name: activeStack.name,
          description: activeStack.description,
          toolSlugs: activeStack.toolSlugs,
        } satisfies SharedStack)}`
      : "";

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const stack = addStack(newName.trim() || "Untitled stack", newDesc);
    setActiveId(stack.id);
    setNewName("");
    setNewDesc("");
    setCreating(false);
  }

  async function copyLink() {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function addPickedTool() {
    if (!activeStack || !pick) return;
    updateStack(activeStack.id, { toolSlugs: [...activeStack.toolSlugs, pick] });
    setPick("");
  }

  function removeTool(slug: string) {
    if (!activeStack) return;
    updateStack(activeStack.id, { toolSlugs: activeStack.toolSlugs.filter((s) => s !== slug) });
  }

  function saveShared() {
    if (!shared) return;
    const stack = addStack(shared.name, shared.description, shared.toolSlugs);
    setActiveId(stack.id);
    router.replace("/stacks");
  }

  const sharedTools = shared ? shared.toolSlugs.map((s) => toolBySlug[s]).filter((t): t is Tool => Boolean(t)) : [];

  return (
    <div className="container-page py-10">
      <div className="max-w-3xl">
        <p className="eyebrow">AI Stack Builder</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Build your AI stack</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          A stack is a group of AI tools that work together for one workflow, such as research, writing, images and
          video. Create a stack, add tools and share it with a link.
        </p>
      </div>

      {shared && (
        <section className="card mt-6 border-sky/40 p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky">
            <Share2 className="h-3.5 w-3.5" />
            Shared stack
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white">{shared.name}</h2>
          {shared.description && <p className="mt-1.5 text-sm text-slate-300">{shared.description}</p>}

          {sharedTools.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">This shared link does not contain any valid tools.</p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sharedTools.map((t) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="card card-hover flex items-center gap-3 p-3">
                  <ToolLogo monogram={t.monogram} tint={t.logoTint} size="sm" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-white">{t.name}</span>
                    <span className="block truncate text-xs text-slate-400">{categoryName(t.category)}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={saveShared} disabled={!ready || sharedTools.length === 0} className="btn-primary">
              <Plus className="h-4 w-4" />
              Save to my stacks
            </button>
            <button type="button" onClick={() => router.replace("/stacks")} className="btn-ghost">
              View my stacks
            </button>
          </div>
        </section>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* My stacks */}
        <aside className="card h-fit p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <Layers className="h-4 w-4 text-sky" />
              My stacks
              {stacks.length > 0 && <span className="text-slate-500">({stacks.length})</span>}
            </h2>
            {!creating && (
              <button type="button" onClick={() => setCreating(true)} className="btn-primary btn-sm">
                <Plus className="h-3.5 w-3.5" />
                New
              </button>
            )}
          </div>

          {creating && (
            <form onSubmit={handleCreate} className="mt-4 space-y-2.5 rounded-xl border border-line bg-ink-2/60 p-3">
              <div>
                <label htmlFor="stack-new-name" className="mb-1 block text-xs font-semibold text-slate-300">Stack name</label>
                <input
                  id="stack-new-name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="input py-2 text-sm"
                  placeholder="e.g. Content creation workflow"
                  maxLength={60}
                />
              </div>
              <div>
                <label htmlFor="stack-new-desc" className="mb-1 block text-xs font-semibold text-slate-300">Short description</label>
                <input
                  id="stack-new-desc"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="input py-2 text-sm"
                  placeholder="Optional"
                  maxLength={140}
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary btn-sm flex-1">Create stack</button>
                <button type="button" onClick={() => setCreating(false)} className="btn-ghost btn-sm">Cancel</button>
              </div>
            </form>
          )}

          {stacks.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              You have no stacks yet. Create one and add tools from the directory.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {stacks.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left transition",
                      s.id === activeId
                        ? "border-brand/60 bg-brand/10"
                        : "border-line bg-ink-2/40 hover:border-brand/40",
                    )}
                  >
                    <span className="block truncate text-sm font-semibold text-white">{s.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {s.toolSlugs.length} tool{s.toolSlugs.length === 1 ? "" : "s"} · {formatDate(s.createdAt)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-4 text-xs leading-relaxed text-slate-500">For this MVP, stacks are stored in your browser. Share links encode the stack in the URL.</p>
        </aside>

        {/* Editor */}
        <div className="min-w-0">
          {!ready ? (
            <div className="card h-64 animate-pulse" />
          ) : !activeStack ? (
            <div className="card flex flex-col items-center px-6 py-16 text-center">
              <Layers className="h-9 w-9 text-slate-600" />
              <h2 className="mt-4 text-lg font-bold text-white">Start your first AI stack</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                Example: a content workflow with one tool for research, one for writing, one for images and one for
                video. Add any tools you like.
              </p>
              <button type="button" onClick={() => setCreating(true)} className="btn-primary mt-5">
                <Plus className="h-4 w-4" />
                Create a stack
              </button>
            </div>
          ) : (
            <div className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <label htmlFor="stack-name" className="mb-1 block text-xs font-semibold text-slate-400">Stack name</label>
                  <input
                    id="stack-name"
                    value={activeStack.name}
                    onChange={(e) => updateStack(activeStack.id, { name: e.target.value || "Untitled stack" })}
                    className="input text-lg font-bold"
                    maxLength={60}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeStack(activeStack.id)}
                  className="btn-ghost btn-sm mt-5 border-rose-400/30 text-rose-300 hover:border-rose-400/60 hover:text-rose-200"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>

              <div className="mt-3">
                <label htmlFor="stack-desc" className="mb-1 block text-xs font-semibold text-slate-400">Description</label>
                <input
                  id="stack-desc"
                  value={activeStack.description}
                  onChange={(e) => updateStack(activeStack.id, { description: e.target.value })}
                  className="input"
                  placeholder="What is this stack for?"
                  maxLength={140}
                />
              </div>

              {/* Tools in stack */}
              <h3 className="mt-6 text-sm font-bold text-white">
                Tools in this stack <span className="font-normal text-slate-500">({activeTools.length})</span>
              </h3>
              {activeTools.length === 0 ? (
                <p className="mt-2 rounded-xl border border-dashed border-line p-4 text-sm text-slate-400">
                  No tools yet. Add your first tool below.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {activeTools.map((t) => (
                    <li key={t.slug} className="flex items-center gap-3 rounded-xl border border-line bg-ink-2/50 p-3">
                      <ToolLogo monogram={t.monogram} tint={t.logoTint} size="sm" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/tools/${t.slug}`} className="block truncate text-sm font-bold text-white hover:text-sky">
                          {t.name}
                        </Link>
                        <p className="truncate text-xs text-slate-400">{categoryName(t.category)} · {t.tagline}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTool(t.slug)}
                        aria-label={`Remove ${t.name} from stack`}
                        className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-white/5 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <select
                  value={pick}
                  onChange={(e) => setPick(e.target.value)}
                  aria-label="Choose a tool to add"
                  className="input flex-1"
                >
                  <option value="">Choose a tool to add...</option>
                  {available.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.name} — {categoryName(t.category)}
                    </option>
                  ))}
                </select>
                <button type="button" onClick={addPickedTool} disabled={!pick} className="btn-primary sm:w-32">
                  <Plus className="h-4 w-4" />
                  Add tool
                </button>
              </div>

              {/* Share */}
              <div className="mt-6 rounded-xl border border-line bg-ink-2/50 p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                  <Link2 className="h-4 w-4 text-sky" />
                  Share this stack
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Anyone with the link can see the stack and tools. The link contains the stack details.
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    readOnly
                    value={shareLink}
                    onFocus={(e) => e.currentTarget.select()}
                    aria-label="Share link"
                    className="input flex-1 text-xs text-slate-300"
                  />
                  <button type="button" onClick={copyLink} disabled={!shareLink} className="btn-ghost sm:w-36">
                    {copied ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy link"}
                  </button>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Created {formatDate(activeStack.createdAt)}. Stack content updates as you edit it.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
