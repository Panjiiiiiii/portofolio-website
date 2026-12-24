"use client";

import { useSyncExternalStore } from "react";
import { workingHours, workWithMe } from "@/data/work";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_MIN = 24 * 60;

const noopSubscribe = () => () => {};
// A string, so the snapshot stays equal between renders.
const readZone = () =>
  `${-new Date().getTimezoneOffset()}|${Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""}`;

const mod = (n: number, m: number) => ((n % m) + m) % m;
const clock = (min: number) => {
  const m = mod(min, DAY_MIN);
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

/** `shift` is the visitor's offset from Malang in minutes. A shift past midnight also moves the days. */
function Lines({ shift }: { shift: number }) {
  return workingHours.slots.map((s) => {
    const start = s.start + shift;
    const dayShift = Math.floor(start / DAY_MIN);
    return (
      <span key={s.start} className="block tabular-nums">
        {DAYS[mod(s.fromDay + dayShift, 7)]} to {DAYS[mod(s.toDay + dayShift, 7)]}, {clock(start)} to{" "}
        {clock(s.end + shift)}
      </span>
    );
  });
}

/** Malang hours in the HTML, plus the same hours in the visitor's time zone once the browser reports it. */
export function WorkingHours() {
  const zone = useSyncExternalStore(noopSubscribe, readZone, () => null);
  const [offset, name] = zone?.split("|") ?? [];
  const shift = zone ? Number(offset) - workingHours.utcOffset : 0;

  return (
    <>
      <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
        <dt className="font-mono text-[13px] tracking-[0.08em] text-muted">{workWithMe.hoursLabel}</dt>
        <dd className="text-fg">
          <Lines shift={0} />
          <span className="mt-1 block text-muted">{workWithMe.hoursZone}</span>
        </dd>
      </div>
      {shift !== 0 && (
        <div className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
          <dt className="font-mono text-[13px] tracking-[0.08em] text-muted">{workWithMe.localLabel}</dt>
          <dd className="text-fg">
            <Lines shift={shift} />
            {name && <span className="mt-1 block text-muted">{name.replace(/_/g, " ")}</span>}
          </dd>
        </div>
      )}
    </>
  );
}
