import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Instagram, Ticket } from "lucide-react";
import { Eyebrow, HEX, Shape, PlayButton, MediaPlaceholder } from "./primitives";
import { FOUNDATION, EVENT, TICKET_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE, IMAGES, VIDEOS } from "@/data/content";

export default function EventInfo() {
  return (
    <section id="event-details" className="relative py-24 sm:py-32 border-t-[3px] border-ink bg-ink text-cream overflow-hidden" data-testid="event-info-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Make a Sunday of it */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow color="lime">Event Details</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              Make a <span className="text-amber">Sunday of it.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg font-medium text-cream/70">
              Visit the Grown-Up Zone, take on a life-size challenge and grab a bite before the next round. You’ve got seven hours to find your favourite.
            </p>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[2rem] rounded-tr-[6rem] border-[4px] border-cream shadow-[10px_10px_0px_0px_rgba(12,182,191,1)]"
            >
              <div className="bg-gradient-to-br from-amber/20 via-coral/10 to-pink/20 p-10 sm:p-14">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-cream/60 mb-4">Save the Date</div>
                <div className="text-5xl sm:text-6xl font-black tracking-tighter leading-[0.9]">{EVENT.dateDay}</div>
                <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight">{EVENT.dateMonth}</div>
                <div className="mt-2 text-sm font-bold uppercase tracking-wide text-cream/70">{EVENT.day}</div>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-base font-semibold">
                    <Clock className="h-5 w-5 text-amber" /> {EVENT.timeIST}
                  </div>
                  <div className="flex items-center gap-3 text-base font-semibold">
                    <MapPin className="h-5 w-5 text-coral" /> {EVENT.venue}
                  </div>
                </div>
                <div className="mt-4 text-xs font-bold uppercase tracking-wide text-cream/55">{EVENT.ages}</div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PlayButton href={TICKET_URL} color="pink" testid="event-register-btn">
                    <Ticket className="h-5 w-5" /> Register Now
                  </PlayButton>
                </div>
              </div>
            </motion.div>
            <div className="absolute -bottom-5 -left-4 animate-floaty"><Shape type="star" color="amber" size={56} /></div>
          </div>
        </div>

        {/* Counters — first figure clearly historical (Playtopia 1.0) */}
        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {FOUNDATION.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="rounded-3xl border-[3px] border-cream/25 p-8" data-testid={`foundation-stat-${i}`}>
              <div className="text-5xl sm:text-6xl font-black tracking-tighter" style={{ color: HEX[f.color] }}>{f.k}</div>
              <p className="mt-3 text-base font-semibold text-cream/70 leading-snug">{f.label}</p>
              {f.historical && <span className="mt-2 inline-block rounded-full border border-cream/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-cream/60">Playtopia 1.0</span>}
            </motion.div>
          ))}
        </div>

        {/* Instagram feature */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center rounded-[2rem] border-[3px] border-cream/25 p-8 sm:p-10">
          <div>
            <Eyebrow color="pink">On Instagram</Eyebrow>
            <h3 className="mt-4 text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95]">
              See Playtopia in action
            </h3>
            <p className="mt-5 max-w-md text-lg font-medium text-cream/70">
              Catch highlights from our first edition and follow us for game reveals and updates from Undri.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Playtopia on Instagram"
              data-testid="instagram-follow-link"
              className="mt-7 inline-flex items-center gap-3 rounded-full border-[3px] border-cream bg-pink px-7 py-3.5 text-sm sm:text-base font-extrabold uppercase tracking-wide text-white shadow-[6px_6px_0px_0px_rgba(247,244,236,1)] hover:shadow-[2px_2px_0px_0px_rgba(247,244,236,1)] hover:translate-x-[4px] hover:translate-y-[4px] transition-[transform,box-shadow] duration-150"
            >
              <Instagram className="h-5 w-5" /> Follow {INSTAGRAM_HANDLE}
            </a>
          </div>
          <div className="relative h-[240px] sm:h-[300px] overflow-hidden rounded-[1.5rem] border-[3px] border-cream">
            {VIDEOS.highlights ? (
              <video
                className="h-full w-full object-cover"
                src={VIDEOS.highlights}
                poster={VIDEOS.highlightsPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Highlights from Playtopia 1.0"
              />
            ) : IMAGES.instagram ? (
              <img src={IMAGES.instagram} alt="Highlights from Playtopia 1.0" className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <MediaPlaceholder color="pink" label="Highlights from Playtopia 1.0" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
