import React from "react";
import { motion } from "framer-motion";
import { Ticket } from "lucide-react";
import { Eyebrow, PlayButton, HEX, Shape, MediaPlaceholder } from "./primitives";
import { ATTRACTIONS, MORE_AT_PLAYTOPIA, SPONSORS, TICKET_URL } from "@/data/content";

export default function KeyAttractions() {
  return (
    <section id="attractions" className="relative py-24 sm:py-32 overflow-hidden" data-testid="attractions-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow color="coral">Featured Attractions</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              Which game will <span className="text-pink">settle the score?</span>
            </h2>
          </div>
          <PlayButton href={TICKET_URL} color="coral" testid="attractions-register-btn"><Ticket className="h-5 w-5" /> Register Now</PlayButton>
        </div>

        <div className="mt-16 space-y-8">
          {ATTRACTIONS.map((a, i) => {
            const flip = i % 2 === 1;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`grid items-center gap-8 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
                data-testid={`attraction-${i}`}
              >
                <div className="relative">
                  <div className={`relative overflow-hidden border-[4px] border-ink shadow-[10px_10px_0px_0px_#141414] ${flip ? "rounded-[2rem] rounded-bl-[6rem]" : "rounded-[2rem] rounded-tr-[6rem]"}`}>
                    {a.img ? (
                      <img src={a.img} alt={a.title} className="h-[300px] sm:h-[420px] w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="h-[300px] sm:h-[420px] w-full"><MediaPlaceholder color={a.color} label={`${a.title} photo`} /></div>
                    )}
                    <div className="absolute inset-0 mix-blend-multiply opacity-15" style={{ backgroundColor: HEX[a.color] }} />
                  </div>
                  <div className="absolute -top-5 -left-4 animate-floaty"><Shape type={["star","triangle","plus"][i]} color={a.color} size={56} /></div>
                </div>

                <div className={`${flip ? "lg:pr-10" : "lg:pl-10"}`}>
                  <div className="inline-flex rounded-full border-2 border-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em]" style={{ backgroundColor: HEX[a.color], color: a.color === "pink" || a.color === "coral" || a.color === "purple" ? "#fff" : "#141414" }}>
                    {a.tag}
                  </div>
                  <h3 className="mt-5 text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[0.9]">{a.title}</h3>
                  <p className="mt-5 max-w-md text-lg sm:text-xl font-medium text-ink/75">{a.line}</p>
                  <div className="mt-6 text-8xl font-black tracking-tighter text-ink/10 select-none leading-none">0{i + 1}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* More at Playtopia */}
        <div className="mt-24" data-testid="more-at-playtopia">
          <Eyebrow color="teal">More at Playtopia</Eyebrow>
          <h3 className="mt-3 text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95]">
            Plenty more to play.
          </h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_AT_PLAYTOPIA.map((m, i) => {
              const dark = m.color === "pink" || m.color === "coral" || m.color === "purple";
              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative overflow-hidden rounded-3xl border-[3px] border-ink p-7 shadow-[6px_6px_0px_0px_#141414]"
                  style={{ backgroundColor: HEX[m.color], color: dark ? "#fff" : "#141414" }}
                  data-testid={`more-card-${i}`}
                >
                  <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight">{m.title}</h4>
                  <p className="mt-3 text-sm sm:text-base font-semibold leading-snug max-w-[24ch]">{m.line}</p>
                  <div className="absolute -bottom-4 -right-4 opacity-90"><Shape type={["star", "plus", "triangle", "circle"][i]} color="cream" size={56} /></div>
                </motion.div>
              );
            })}
          </div>

          {/* Sponsors / Partner Play Zone */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="mt-6 grid overflow-hidden rounded-3xl border-[3px] border-ink bg-cream shadow-[6px_6px_0px_0px_#141414] md:grid-cols-[0.9fr_1.1fr]"
            data-testid="sponsors-card"
          >
            <div className="relative h-52 overflow-hidden border-b-[3px] border-ink md:h-auto md:border-b-0 md:border-r-[3px]">
              {SPONSORS.img ? (
                <img src={SPONSORS.img} alt={SPONSORS.title} className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <MediaPlaceholder color={SPONSORS.color} label={`${SPONSORS.title} photo`} />
              )}
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <div className="inline-flex w-fit rounded-full border-2 border-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-white" style={{ backgroundColor: HEX[SPONSORS.color] }}>
                Partners
              </div>
              <h4 className="mt-4 text-3xl sm:text-4xl font-black uppercase tracking-tighter">{SPONSORS.title}</h4>
              <p className="mt-3 max-w-md text-base sm:text-lg font-medium text-ink/75">{SPONSORS.line}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
