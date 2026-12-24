import { AnchorButton } from "@/components/ui/Button";
import { WorkingHours } from "@/components/ui/WorkingHours";
import { email } from "@/data/contact";
import { process, workWithMe } from "@/data/work";

const heading =
  "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.02em]";

/** Services and process, inside Contact between the heatmap and the call to action. */
export function WorkWithMe() {
  return (
    <div className="px-6 pt-[clamp(96px,12vw,180px)] md:px-12">
      <div className="mx-auto grid max-w-[1200px] gap-16 md:grid-cols-12 md:gap-8">
        <div id={workWithMe.id} className="scroll-mt-28 md:col-span-7">
          <h2 data-focus-target tabIndex={-1} className={heading}>
            {workWithMe.title}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-fg">{workWithMe.intro}</p>
          <ul className="mt-10 border-t border-line">
            {workWithMe.services.map((s) => (
              <li key={s.name} className="border-b border-line py-4">
                <h3 className="text-[17px] font-medium text-fg">{s.name}</h3>
                <p className="mt-1 max-w-[34rem] text-muted">{s.detail}</p>
              </li>
            ))}
          </ul>
          <dl>
            <WorkingHours />
          </dl>
          <p className="mt-10 text-lg text-fg">{workWithMe.prompt}</p>
          <div className="mt-4">
            <AnchorButton href={`mailto:${email}`} variant="primary">
              {workWithMe.button}
            </AnchorButton>
          </div>
        </div>

        <div className="md:col-span-5 md:pl-10">
          <h2 className={heading}>{process.title}</h2>
          <ol className="mt-10 border-t border-line">
            {process.steps.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[2rem_1fr] border-b border-line py-4">
                <span aria-hidden className="pt-1 font-mono text-[13px] text-muted tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[17px] font-medium text-fg">{s.name}</h3>
                  <p className="mt-1 text-muted">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="grid grid-cols-[4.5rem_1fr] border-b border-line py-4">
            <dt className="pt-0.5 font-mono text-[13px] tracking-[0.08em] text-muted">{process.toolsLabel}</dt>
            <dd className="text-fg">{process.tools}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
