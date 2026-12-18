import { useLocalized, useMaybeLocalized } from "../i18n/useLanguage";
import { useT } from "../i18n/strings";
import { site } from "../config/site";
import type { ExperienceItem } from "../types";
import { Section } from "./Section";

function ExperienceEntry({ job }: { job: ExperienceItem }) {
  const role = useLocalized(job.role);
  const organization = useMaybeLocalized(job.organization);
  const period = useLocalized(job.period);
  const summary = useLocalized(job.summary);

  return (
    <li className="group relative">
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[1.8125rem] h-2.5 w-2.5 rounded-full bg-stone-700 ring-4 ring-ink transition group-hover:bg-accent"
      />
      {/* The period rides with the organization so a long role title can
          wrap without leaving a gap beside it. */}
      <h3 className="font-display font-semibold">{role}</h3>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-sm font-medium text-accent-soft">{organization}</p>
        <span className="text-xs whitespace-nowrap text-stone-300">{period}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-stone-300">{summary}</p>
    </li>
  );
}

export function Experience() {
  const t = useT();

  return (
    <Section id="experience" title={t("experienceHeading")}>
      <ol className="mt-5 space-y-7 border-l border-stone-800 pl-6">
        {site.experience.map((job) => (
          <ExperienceEntry key={`${job.role.en}-${job.period.en}`} job={job} />
        ))}
      </ol>
    </Section>
  );
}
