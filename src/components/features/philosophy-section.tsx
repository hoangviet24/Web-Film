import { Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/motion-primitives";

const PRINCIPLES = [
  {
    icon: HardDrive,
    label: "LOCAL FIRST",
    title: "Your library stays on your machine",
    description:
      "Movies, series groupings, watch history, favorites, and cached thumbnails are stored locally on your Windows drive — ready to open offline.",
  },
  {
    icon: Cpu,
    label: "LIGHTWEIGHT",
    title: "Native speed, built in Rust",
    description:
      "Engineered with Rust, egui/eframe, and embedded libVLC. No Chromium runtime, no background web server, and minimal overhead while watching.",
  },
  {
    icon: ShieldCheck,
    label: "YOUR CONTROL",
    title: "No accounts or subscriptions",
    description:
      "No mandatory sign-in, no cloud library dependency, and no subscription tier. Choose between a standard Windows Installer or a Portable ZIP.",
  },
] as const;

export function PhilosophySection() {
  return (
    <section className="border-b border-white/8 bg-[#111111]/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3B9EFF]">
              Product Philosophy
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Desktop software that respects your files and attention.
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.label} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-lg border border-white/8 bg-[#161616] p-6 transition-colors hover:border-white/14">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#202020] text-[#3B9EFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#71717A]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
