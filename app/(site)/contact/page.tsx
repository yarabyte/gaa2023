import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'
import { IconMail, IconPhone, IconMapPin, IconArrowRight } from '@tabler/icons-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        eyebrow="Contact"
        title="Get In Touch"
        subtitle="Let's discuss how we can help transform your advocacy"
      />

      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Contact info */}
          <div>
            <span className="eyebrow text-gold">Reach us</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 mb-6 text-balance">
              Start the conversation
            </h2>
            <p className="text-ink/70 leading-relaxed mb-10">
              Whether you&apos;re ready to launch a campaign or just exploring ideas, our team is here to help you make measurable impact.
            </p>

            <ul className="space-y-5">
              {[
                { icon: IconMail, label: 'Email', value: 'hello@gaa.org' },
                { icon: IconPhone, label: 'Phone', value: '+1 (555) 012-3456' },
                { icon: IconMapPin, label: 'Office', value: 'Global · Remote-first' },
              ].map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex items-center justify-center size-12 rounded-full bg-forest/10 text-forest shrink-0">
                    <Icon className="size-5" stroke={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted">{label}</span>
                    <span className="block font-semibold text-ink">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-line bg-white p-8 md:p-10 shadow-[0_2px_40px_rgba(11,18,13,0.05)]">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-line rounded-full bg-sand/40 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-line rounded-full bg-sand/40 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-line rounded-full bg-sand/40 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Organization</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-line rounded-full bg-sand/40 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                  placeholder="Your Organization"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-line rounded-3xl bg-sand/40 focus:outline-none focus:border-forest focus:bg-white transition-colors resize-none"
                  placeholder="Tell us about your advocacy goals..."
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-forest text-cream font-semibold rounded-full hover:bg-forest-soft transition-colors"
              >
                Send Message
                <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" stroke={2} />
              </button>
            </form>
          </div>
        </div>
      </SectionContainer>

      <PageCta {...pageCtas.contact} />
      <Footer />
    </div>
  )
}
