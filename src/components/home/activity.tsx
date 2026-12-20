import { FiGithub as Github } from "react-icons/fi";
import snapshot from "@/utilities/github-snapshot.json";

const profile = "https://github.com/SaifIsCoder";
const colors = ["bg-muted", "bg-emerald-200", "bg-emerald-400", "bg-emerald-600", "bg-emerald-800"];

async function getCalendar() {
  try {
    const response = await fetch("https://github.com/users/SaifIsCoder/contributions", {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return snapshot;
    const html = await response.text();
    // GitHub lists cells by weekday. Restore chronological order before laying out weeks.
    const cells = Array.from(html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g))
      .sort((a, b) => a[1].localeCompare(b[1]));
    if (cells.length < 365 || cells.length > 371) return snapshot;
    return { start: cells[0][1], levels: cells.map(cell => cell[2]).join("") };
  } catch {
    return snapshot;
  }
}

export default async function Activity() {
  const { start, levels } = await getCalendar();
  const first = new Date(start);
  const days = Array.from(levels, (value, i) => ({
    date: new Date(first.getTime() + i * 86400000),
    level: Number(value),
  }));
  const end = days[days.length - 1].date;
  const active = days.filter(day => day.level > 0).length;
  const format = (date: Date) => date.toLocaleDateString("en-US", {
    timeZone: "UTC", month: "short", day: "numeric", year: "numeric",
  });

  return (
    <section className="w-full max-w-4xl px-5 lg:px-0" aria-labelledby="activity">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="activity" className="text-2xl font-bold">GitHub contributions</h2>
        <a href={profile} className="inline-flex gap-2 items-center text-sm hover:underline">
          <Github size={16} /> @SaifIsCoder
        </a>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {active} active days · {format(first)} – {format(end)}
      </p>
      <div className="mt-5 grid grid-flow-col grid-rows-7 auto-cols-fr gap-px sm:gap-1"
        role="img" aria-label={`Daily GitHub activity from ${format(first)} through ${format(end)}. ${active} days with contributions.`}>
        {days.map(({ date, level }, index) => (
          <span key={index} title={`${format(date)} · Activity level ${level} of 4`}
            style={index === 0 ? { gridRowStart: first.getUTCDay() + 1 } : undefined}
            className={`aspect-square rounded-[1px] sm:rounded-sm ${colors[level]}`} />
        ))}
      </div>
      <div className="flex justify-end items-center gap-1 text-xs mt-3 text-muted-foreground">
        Less {colors.map(color => <span key={color} className={`size-3 rounded-sm ${color}`} />)} More
      </div>
    </section>
  );
}
