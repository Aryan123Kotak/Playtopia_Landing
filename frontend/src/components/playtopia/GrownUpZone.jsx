import React from "react";
import { motion } from "framer-motion";
import { Ticket } from "lucide-react";
import { Eyebrow, HEX, Shape, PlayButton, MediaPlaceholder } from "./primitives";
import { GROWN_UP, IMAGES, TICKET_URL } from "@/data/content";

export default function GrownUpZone() {
  return (
    <section id="grown-up-zone" className="relative scroll-mt-24 py-24 sm:py-32 border-y-[3px] border-ink overflow-hidden" style={{ backgroundColor: "#EFE9DA" }} data-testid="grown-up-zone-section">
      <div className="pointer-events-none absolute -top-10 right-8 animate-spinslow opacity-70"><Shape type="ring" color="pink" size={110} /></div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow color="pink">Grown-Up Zone</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              Parents, it’s <span className="text-pink">your turn</span> to play.
            </h2>
            {GROWN_UP.intro.map((p, i) => (
              <p key={i} className={`${i === 0 ? "mt-6" : "mt-4"} max-w-xl text-lg font-medium text-ink/75 leading-relaxed`}>{p}</p>
            ))}
          </div>

          {/* Full-width photo of adults playing (placeholder until supplied) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[280px] sm:h-[360px] overflow-hidden rounded-[2rem] rounded-tr-[6rem] border-[4px] border-ink shadow-[10px_10px_0px_0px_#141414]">
              {IMAGES.grownUpZoneWide ? (
                <img src={IMAGES.grownUpZoneWide} alt="Grown-ups playing at Playtopia" className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <MediaPlaceholder color="pink" label="Grown-Up Zone photo" />
              )}
            </div>
            <div className="absolute -bottom-5 -left-4 animate-floaty"><Shape type="star" color="amber" size={54} /></div>
          </motion.div>
        </div>

        {/* Three ways to play */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {GROWN_UP.ways.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-cream p-7 shadow-[6px_6px_0px_0px_#141414]"
              data-testid={`grown-up-way-${i}`}
            >
              <div className="text-4xl mb-4">{w.emoji}</div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight" style={{ color: HEX[w.color] }}>{w.title}</h3>
              <p className="mt-3 text-base font-medium text-ink/75 leading-snug">{w.line}</p>
              <div className="absolute -bottom-3 -right-3 opacity-90"><Shape type={["triangle", "plus", "star"][i]} color={w.color} size={48} /></div>
            </motion.div>
          ))}
        </div>

        {/* Activity line-up */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">The line-up</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {GROWN_UP.activities.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-cream p-7 shadow-[6px_6px_0px_0px_#141414]"
                data-testid={`grown-up-activity-${i}`}
              >
                <div className="text-xs font-extrabold uppercase tracking-[0.2em]" style={{ color: HEX[a.color] }}>0{i + 1}</div>
                <h4 className="mt-3 text-xl sm:text-2xl font-black uppercase tracking-tight">{a.title}</h4>
                <p className="mt-2 text-base font-medium text-ink/75 leading-snug">{a.line}</p>
                <div className="absolute -bottom-3 -right-3 opacity-80"><Shape type={["plus", "star", "triangle"][i]} color={a.color} size={44} /></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Booking */}
        <div className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between rounded-3xl border-[3px] border-ink bg-pink/10 p-8">
          <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight">Ready to challenge your friends?</div>
          <PlayButton href={TICKET_URL} color="pink" testid="grown-up-register-btn"><Ticket className="h-5 w-5" /> Register Now</PlayButton>
        </div>
      </div>
    </section>
  );
}
