"use client";
import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import prompts from "./prompts.json";
import sources from "./sources.json";

const stories = [...new Set(prompts.map((p) => p.story))];
const init = [60, 10, 6, 8, 20];
export function MathLab() {
  const [inputs, setInputs] = useState(init.map(String));
  const [price, film, fees, time, ads] = inputs.map((x) =>
    Math.max(0, Number(x) || 0),
  );
  const room = price - film - fees - time,
    net = room - ads;
  const dollars = (x: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }).format(x);
  return (
    <div className="my-5 rounded-2xl border border-hairline bg-navy-raised p-5 sm:p-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {[
          "Sale price",
          "Make the film",
          "Fees + refunds",
          "Your time",
          "Ads per sale",
        ].map((x, i) => (
          <label key={x} className="text-sm">
            {x}
            <input
              type="number"
              inputMode="decimal"
              step=".01"
              min="0"
              value={inputs[i]}
              onChange={(e) =>
                setInputs(inputs.map((v, n) => (n === i ? e.target.value : v)))
              }
              onBlur={() =>
                setInputs(
                  inputs.map((x) => String(Math.max(0, Number(x) || 0))),
                )
              }
              className="mt-2 block w-full rounded-lg border border-hairline bg-navy px-3 py-3 text-lg text-white"
            />
          </label>
        ))}
      </div>
      <div
        aria-live="polite"
        className="my-6 grid gap-5 border-y border-hairline py-5 sm:grid-cols-2"
      >
        <p>
          {room < 0 ? "Loss before ads" : "Most you can pay for one sale"}
          <span className="block font-display text-4xl font-semibold text-white">
            {dollars(room)}
          </span>
        </p>
        <p>
          Left after ads, before other bills
          <span
            className={
              "block font-display text-4xl font-semibold " +
              (net < 0 ? "text-rose-300" : "text-teal-300")
            }
          >
            {dollars(net)}
          </span>
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {[40, 20].map((x) => (
          <button
            key={x}
            onClick={() => setInputs([...init.slice(0, 4), x].map(String))}
            className="min-h-11 rounded-full border border-hairline px-4 text-sm hover:border-vivid-blue"
          >
            {x === 40 ? "Try $40 ads" : "Reset example"}
          </button>
        ))}
      </div>
    </div>
  );
}
export function PromptLab() {
  const [story, setStory] = useState(stories[0]);
  const [filter, setFilter] = useState("All");
  const group = prompts.filter((p) => p.story === story);
  const rows = group.filter((p) => filter === "All" || p.stage === filter);
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2">
        {stories.map((s, i) => (
          <button
            className={
              "min-h-11 rounded-full border border-hairline px-4 text-sm font-semibold " +
              (story === s
                ? "bg-vivid-blue text-white"
                : "hover:border-vivid-blue")
            }
            key={s}
            aria-pressed={story === s}
            onClick={() => {
              setStory(s);
              setFilter("All");
            }}
          >
            {i + 1}. {s}
          </button>
        ))}
      </div>
      <p className="my-5 text-base">
        {story === stories[0]
          ? "Use a style image, a photo of each person, then a picture of the pair. Add a scene example when asked. Keep that order."
          : story === stories[1]
            ? "Ben and Anna are stand-in names. Start with two couple photos and a style frame. Later prompts reuse your best stills."
            : "Use images 02 to 05 from The first Hey. This was a 480p test. The full movies used 1080p."}
      </p>
      <div className="flex flex-wrap items-center gap-x-4">
        {["All", ...new Set(group.map((p) => p.stage))].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={
              "min-h-11 text-sm " +
              (filter === f
                ? "border-b-2 border-vivid-blue text-white"
                : "text-silver-muted hover:text-white")
            }
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-sm text-silver-muted">
          {rows.length} prompts
        </span>
      </div>
      {rows.map((p) => (
        <details key={story + p.name} className="border-t border-hairline py-1">
          <summary className="cursor-pointer py-4 font-semibold">
            {p.name}{" "}
            <span className="ml-2 text-sm font-normal text-silver-muted">
              {p.model}
            </span>
          </summary>
          <div className="rounded-xl bg-navy-raised p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              {p.setup}
              <CopyButton text={p.body} label="Copy prompt" />
            </div>
            <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed">
              {p.body}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
export function Evidence() {
  const [q, setQ] = useState("");
  const hits = sources.filter((x) =>
    (x.who + " " + x.what + " " + x.kind + " " + x.date)
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <div>
      <input
        type="search"
        aria-label="Search sources"
        placeholder="Try Swiss, fees or Marc"
        className="my-5 w-full rounded-xl border border-hairline bg-navy-raised p-4"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <span className="mb-3 block text-sm text-silver-muted" aria-live="polite">
        {hits.length} links · All dates in 2026, UTC
      </span>
      <div className="max-h-[520px] overflow-y-auto">
        {hits.map((x) => (
          <a
            key={x.key}
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid gap-1 border-t border-hairline py-4 pr-2 text-base hover:text-white sm:grid-cols-[165px_1fr_18px]"
          >
            <span className="font-semibold">
              {x.who}
              <small className="block font-normal text-silver-muted">
                {x.date} · {x.kind}
              </small>
            </span>
            <span>{x.what}</span>
            <span aria-hidden>↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
