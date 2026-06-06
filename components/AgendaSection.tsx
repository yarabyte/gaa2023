'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { IconArrowRight, IconCalendar, IconMapPin } from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { fadeRight, fadeUp } from '@/lib/motion'
import { agendaEvents } from '@/lib/data'

function formatEventDate(dateString: string) {
  const date = new Date(`${dateString}T12:00:00`)
  return {
    day: date.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: date.toLocaleDateString('en-GB', { month: 'short' }),
    full: date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
  }
}

export function AgendaSection() {
  return (
    <section className="relative bg-cream py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-[min(100%,48rem)] bg-gradient-to-r from-transparent via-line to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <StaggerGroup>
            <motion.div variants={fadeUp} className="mb-10">
              <span className="eyebrow text-forest">Agenda</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 text-ink leading-[1.05] text-balance">
                Upcoming{' '}
                <span className="text-forest">events</span>
              </h2>
              <p className="text-muted leading-relaxed mt-5 text-pretty">
                Join our summits, labs and masterclasses to connect with advocates shaping the future of global change.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
              >
                Request an invitation
                <IconArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  stroke={2}
                />
              </Link>
            </motion.div>

            <div className="flex flex-col gap-4">
              {agendaEvents.map((event) => {
                const { day, month, full } = formatEventDate(event.date)

                return (
                  <motion.article
                    key={event.id}
                    variants={fadeUp}
                    className="group relative rounded-2xl border border-line/70 bg-white p-5 md:p-6 transition-all duration-500 hover:border-forest/25 hover:shadow-[0_20px_50px_rgba(11,18,13,0.07)]"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex shrink-0 flex-col items-center justify-center size-14 rounded-xl bg-forest/[0.08] text-forest">
                        <span className="font-heading text-xl font-bold leading-none">{day}</span>
                        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] mt-1">{month}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <time dateTime={event.date} className="sr-only">{full}</time>
                        <span className="inline-flex items-center rounded-full bg-sand px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest mb-2">
                          {event.type}
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-ink mb-1.5 group-hover:text-forest transition-colors">
                          {event.title}
                        </h3>
                        <p className="inline-flex items-center gap-1.5 text-sm text-muted">
                          <IconMapPin className="size-3.5 shrink-0" stroke={1.5} />
                          {event.location}
                        </p>
                      </div>

                      <Link
                        href="/contact"
                        className="inline-flex shrink-0 items-center gap-2 self-end sm:self-auto rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-soft"
                      >
                        <IconCalendar className="size-4" stroke={1.5} />
                        Register
                      </Link>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </StaggerGroup>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10% 0px -8% 0px', amount: 0.2 }}
            variants={fadeRight}
            className="relative lg:sticky lg:top-28 min-h-[240px] sm:min-h-[320px] lg:min-h-[560px] rounded-[2rem] overflow-hidden"
          >
            <motion.div
              className="absolute inset-0"
              variants={{
                hidden: { scale: 1.06 },
                visible: { scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <Image
                src="/hero/leadership-summit.png"
                alt="Advocates gathering at a global summit"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent"
              aria-hidden="true"
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 p-8 md:p-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -8% 0px', amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow text-gold-soft">Join us</span>
              <p className="font-heading text-2xl md:text-3xl font-semibold text-cream mt-3 leading-snug text-balance">
                Where advocates meet to shape what comes next.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
