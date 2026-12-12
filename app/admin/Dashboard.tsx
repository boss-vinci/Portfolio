"use client";
import { useEffect, useState } from "react";
import {
  Inbox,
  Layers,
  UserRound,
  FileText,
  LogOut,
  Plus,
  ArrowUpRight,
  RefreshCw,
  Trash2,
  Save,
} from "lucide-react";
import type { Content } from "../content";
type Entry = {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
};
const tabs = ["Enquiries", "Projects", "Profile & skills", "Résumé"];
const icons = [Inbox, Layers, UserRound, FileText];
export default function Dashboard() {
  const [visible, reveal] = useState(false);
  const [site, set] = useState<Content | null>(null),
    [version, stamp] = useState(""),
    [busy, wait] = useState(true),
    [note, say] = useState(""),
    [tab, select] = useState(0),
    [dirty, change] = useState(false),
    [pdf, attach] = useState<File | null>(null);
  const [items, show] = useState<Entry[]>([]),
    [total, count] = useState(0),
    [offset, page] = useState(0);
  function reset() {
    reveal(false);
    set(null);
    show([]);
    count(0);
    change(false);
    attach(null);
    select(0);
  }
  async function request(action: string, body?: FormData | string) {
    const res = await fetch("/api/admin?action=" + action, {
      method: "POST",
      headers: { "x-portfolio": "admin" },
      body,
    });
    if (res.status === 401) reset();
    const data = await res
      .json()
      .catch(() => ({ error: "Unable to save. Please try again." }));
    if (!res.ok) throw Error(data.error);
    return data;
  }
  async function run(task: () => Promise<void>, initial = false) {
    wait(true);
    say("");
    try {
      await task();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Please retry.";
      if (!initial || msg !== "Please sign in again.") say(msg);
    } finally {
      wait(false);
    }
  }
  async function refresh(n = 0) {
    const data = await request("inbox&offset=" + n);
    show(data.items);
    count(data.total);
    page(n);
  }
  async function load() {
    const data = await request("load");
    set(data.content);
    stamp(data.version);
    await refresh();
  }
  useEffect(() => {
    void run(load, true);
    const restore = (e: PageTransitionEvent) => {
      if (e.persisted) location.reload();
    };
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function edit(patch: Partial<Content>) {
    set({ ...site!, ...patch });
    change(true);
    say("");
  }
  async function publish() {
    const data = new FormData();
    data.set("content", JSON.stringify(site));
    data.set("version", version);
    if (pdf) data.set("pdf", pdf);
    const result = await request("save", data);
    set(result.content);
    stamp(result.version);
    change(false);
    attach(null);
    say("Published. Your portfolio is up to date.");
  }
  function field(
    label: string,
    value: string,
    update: (s: string) => void,
    max = 200,
    multi = false,
  ) {
    const props = {
      value,
      maxLength: max,
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => update(e.target.value),
    };
    return (
      <label>
        {label}
        {multi ? (
          <textarea rows={max > 2000 ? 8 : 3} {...props} />
        ) : (
          <input {...props} />
        )}
      </label>
    );
  }
  const brand = (
    <a href="/" target="_blank" rel="noopener">
      <img width="46" src="/icon.svg" alt="VM" />
      Vincent Michael
    </a>
  );
  if (!site)
    return (
      <main className="studio signin">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const password = new FormData(e.currentTarget).get("password");
            void run(async () => {
              await request("login", JSON.stringify({ password }));
              await load();
            });
          }}
        >
          {brand}
          <div className="eyebrow">Private access</div>
          <h1>Portfolio admin</h1>
          <label>
            Password
            <input
              type={visible ? "text" : "password"}
              autoCapitalize="none"
              spellCheck={false}
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <label className="check" style={{ margin: 0 }}>
            <input
              type="checkbox"
              checked={visible}
              onChange={(e) => reveal(e.target.checked)}
            />
            Show password
          </label>
          <button className="primary" disabled={busy}>
            {busy ? "Connecting…" : "Sign in"} <ArrowUpRight />
          </button>
          <span role="status" aria-live="polite">
            {note}
          </span>
        </form>
      </main>
    );
  return (
    <main className="studio">
      <div className="bar">
        {brand}
        <a href="/" target="_blank" rel="noopener">
          View site <ArrowUpRight />
        </a>
        <button
          disabled={busy}
          onClick={() => {
            if (!dirty || confirm("Discard unpublished changes?"))
              void run(async () => {
                await request("logout");
                reset();
              });
          }}
        >
          <LogOut />
          Sign out
        </button>
      </div>
      <div className="tools">
        {tabs.map((t, i) => {
          const Icon = icons[i];
          return (
            <button
              key={t}
              aria-pressed={tab === i}
              onClick={() => {
                select(i);
                say("");
              }}
            >
              <Icon />
              {t}
            </button>
          );
        })}
      </div>
      <div className="bar">
        <h1>{tabs[tab]}</h1>
        {tab === 0 ? (
          <button disabled={busy} onClick={() => run(() => refresh())}>
            <RefreshCw />
            Refresh
          </button>
        ) : (
          <button
            className="primary"
            disabled={!dirty || busy}
            onClick={() => run(publish)}
          >
            <Save />
            {busy ? "Saving…" : "Publish changes"}
          </button>
        )}
      </div>
      <div role="status">
        {note ||
          (dirty
            ? "Unpublished changes across tabs will be saved together."
            : busy
              ? "Loading…"
              : "")}
      </div>
      <fieldset disabled={busy}>
        {tab === 0 && (
          <>
            <p>
              {total} {total === 1 ? "enquiry" : "enquiries"} · Newest first
            </p>
            {!items.length && !busy && !note && (
              <article>
                New messages from your contact form will appear here.
              </article>
            )}
            {items.map((m) => (
              <article key={m.id}>
                <div className="bar">
                  <h3>{m.name}</h3>
                  <time>{new Date(m.date).toLocaleString()}</time>
                </div>
                <a
                  href={
                    "mailto:" + encodeURIComponent(m.email).replace("%40", "@")
                  }
                >
                  {m.email} <ArrowUpRight />
                </a>
                <p>{m.message}</p>
              </article>
            ))}
            <div className="bar">
              {offset > 0 && (
                <button onClick={() => run(() => refresh(offset - 10))}>
                  Newer
                </button>
              )}
              {offset + 10 < total && (
                <button onClick={() => run(() => refresh(offset + 10))}>
                  Older
                </button>
              )}
            </div>
          </>
        )}
        {tab === 1 && (
          <>
            <button
              onClick={() =>
                edit({
                  projects: [
                    {
                      title: "",
                      stack: "",
                      description: "",
                      live: "",
                      repo: "",
                      demo: false,
                    },
                    ...site.projects,
                  ],
                })
              }
            >
              <Plus />
              Add project
            </button>
            {site.projects.map((project, i) => {
              const update = (key: string, value: string | boolean) =>
                edit({
                  projects: site.projects.map((p, j) =>
                    i === j ? { ...p, [key]: value } : p,
                  ),
                });
              return (
                <article key={i}>
                  <div className="bar">
                    <h3>{project.title || "New project"}</h3>
                    <button
                      onClick={() => {
                        if (confirm("Remove this project when you publish?"))
                          edit({
                            projects: site.projects.filter((_, j) => j !== i),
                          });
                      }}
                    >
                      <Trash2 />
                      Remove
                    </button>
                  </div>
                  {field("Project name", project.title, (v) =>
                    update("title", v),
                  )}
                  {field(
                    "Technologies",
                    project.stack,
                    (v) => update("stack", v),
                    400,
                  )}
                  {field(
                    "Description",
                    project.description,
                    (v) => update("description", v),
                    1200,
                    true,
                  )}
                  {project.demo ? (
                    <button onClick={() => update("demo", false)}>
                      Replace registration demo with a link
                    </button>
                  ) : (
                    field(
                      "Live URL (optional)",
                      project.live,
                      (v) => update("live", v),
                      1000,
                    )
                  )}
                  {field(
                    "Repository URL (optional)",
                    project.repo,
                    (v) => update("repo", v),
                    1000,
                  )}
                </article>
              );
            })}
          </>
        )}
        {tab === 2 && (
          <>
            <article>
              <label className="check">
                <input
                  type="checkbox"
                  checked={site.available}
                  onChange={(e) => edit({ available: e.target.checked })}
                />
                Available for projects
              </label>
              {field("Professional title", site.title, (v) =>
                edit({ title: v }),
              )}
              {field(
                "Biography",
                site.bio,
                (v) => edit({ bio: v }),
                5000,
                true,
              )}
            </article>
            <h3>Skills</h3>
            {site.skills.map((skill, i) => (
              <article key={i}>
                {skill
                  .map((v, j) =>
                    field(
                      j ? "Skills and tools" : "Category",
                      v,
                      (s) =>
                        edit({
                          skills: site.skills.map((a, k) =>
                            k !== i ? a : a.map((b, l) => (j === l ? s : b)),
                          ),
                        }),
                      j ? 600 : 200,
                      !!j,
                    ),
                  )
                  .map((el, k) => (
                    <div key={k}>{el}</div>
                  ))}
                <button
                  onClick={() =>
                    edit({ skills: site.skills.filter((_, k) => k !== i) })
                  }
                >
                  <Trash2 />
                  Remove category
                </button>
              </article>
            ))}
            <button
              onClick={() => edit({ skills: [...site.skills, ["", ""]] })}
            >
              <Plus />
              Add category
            </button>
          </>
        )}
        {tab === 3 && (
          <article>
            <a
              href={
                site.resume
                  ? "/resume?v=" + site.resume
                  : "/Vincent-Michael.pdf"
              }
              target="_blank"
              rel="noopener"
            >
              View published résumé <ArrowUpRight />
            </a>
            <label>
              Replace public résumé · PDF up to 4 MB
              <input
                type="file"
                key={version}
                accept="application/pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    if (f.size > 4000000) {
                      say("Choose a PDF under 4 MB.");
                      e.target.value = "";
                      return;
                    }
                    attach(f);
                    change(true);
                    say("");
                  }
                }}
              />
            </label>
            {pdf && <p>Ready to publish · {pdf.name}</p>}
          </article>
        )}
      </fieldset>
    </main>
  );
}
