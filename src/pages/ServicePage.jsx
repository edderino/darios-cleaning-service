import { Link } from 'react-router-dom'
import { BUSINESS, TEAM } from '../data'
import { AREAS } from '../servicePages'
import { Phone, Arrow } from '../components/Icons'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import ServiceImage from '../components/ServiceImage'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import Contact from '../components/Contact'

const SITE = 'https://www.darioscleaning.com.au'
const H2 = 'mt-4 max-w-2xl text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tighter'

// One template for the upholstery, water damage and house cleaning pages.
// Layout follows CarpetCleaning.jsx so the pages read as one site.
export default function ServicePage({ page }) {
  const url = SITE + page.path
  const person = TEAM[page.team]
  const tel = `tel:${person.phoneRaw}`
  // 4 items fill a 2x2 grid; 6 fill a 3x2 grid. Never leave a half-empty row.
  const lgCols = page.covers.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'

  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={`${SITE}/social-share.webp`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={`${SITE}/social-share.webp`} />

      <script type="application/ld+json">
        {JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: page.name,
            serviceType: page.serviceType,
            url,
            provider: { '@id': `${SITE}/#business` },
            areaServed: [
              { '@type': 'City', name: 'Canberra' },
              { '@type': 'City', name: 'Queanbeyan' },
            ],
            description: page.description,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: page.name, item: url },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ])}
      </script>

      {/* Hero */}
      <section className="border-t border-transparent pt-32 pb-20 md:pt-44 md:pb-24">
        <div className="wrap grid items-center gap-x-12 gap-y-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Eyebrow>{page.eyebrow}</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-tighter">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-muted">{page.lede}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href={tel} className="btn-accent text-[15px]">
                <Phone width={17} height={17} />
                Call {person.name} · {person.phoneDisplay}
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                Get a quote
                <Arrow width={14} height={14} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <ServiceImage src={page.heroImage} alt={page.heroAlt} />
          </Reveal>
        </div>
      </section>

      {/* What we clean */}
      <section className="border-t border-line py-20 md:py-24">
        <div className="wrap">
          <Reveal>
            <Eyebrow>What we do</Eyebrow>
            <h2 className={H2}>{page.coversTitle}</h2>
          </Reveal>
          <div className={`mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-2 ${lgCols}`}>
            {page.covers.map((c) => (
              <div key={c.title} className="bg-surface p-8">
                <h3 className="text-lg font-semibold tracking-tight text-fg">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / after */}
      {page.slider && (
        <section id="work" className="scroll-mt-20 border-t border-line py-20 md:py-24">
          <div className="wrap grid items-center gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <Eyebrow>The work</Eyebrow>
              <h2 className={H2}>A real Canberra job, before and after.</h2>
              <p className="mt-4 max-w-md text-lg text-muted">Drag to compare.</p>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto w-full max-w-[420px] md:col-span-7 md:mx-0 md:justify-self-end">
              <p className="mb-3 text-sm font-medium text-faint">{page.slider.label}</p>
              <BeforeAfterSlider
                before={page.slider.before}
                after={page.slider.after}
                beforeAlt={page.slider.beforeAlt}
                afterAlt={page.slider.afterAlt}
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* Steps */}
      {page.steps && (
        <section className="border-t border-line py-20 md:py-24">
          <div className="wrap grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <Eyebrow>Step by step</Eyebrow>
              <h2 className={H2}>{page.stepsTitle}</h2>
            </Reveal>
            <ol className="grid gap-8 md:col-span-7">
              {page.steps.map((s, i) => (
                <Reveal key={s.head} delay={i * 0.05}>
                  <li className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                    <span className="font-tight text-2xl font-semibold text-faint">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-fg">{s.head}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Who handles what */}
      {page.split && (
        <section className="border-t border-line py-20 md:py-24">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <Eyebrow>Who to call</Eyebrow>
              <h2 className={H2}>{page.split.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{page.split.body}</p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
                {Object.values(TEAM).map((t) => (
                  <a key={t.name} href={`tel:${t.phoneRaw}`} className="inline-flex items-center gap-2 text-fg transition-colors hover:text-accent">
                    <Phone width={15} height={15} />
                    {t.name} · {t.phoneDisplay}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Areas */}
      <section className="border-t border-line py-20 md:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <Eyebrow>Where we work</Eyebrow>
            <h2 className={H2}>{page.areasTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{page.areasLine}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <li key={a} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line py-20 md:py-24">
        <div className="wrap">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 className={H2}>{page.faqTitle}</h2>
          </Reveal>
          <div className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
            {page.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-fg">
                  {f.q}
                  <Arrow width={16} height={16} className="shrink-0 text-faint transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-fg">{page.cta}</p>
          <a href={tel} className="btn-accent mt-5 text-[15px]">
            <Phone width={17} height={17} />
            Call {person.name} · {person.phoneDisplay}
          </a>
          <p className="mt-8 text-sm text-muted">
            Looking for something else?{' '}
            <Link to="/residential" className="text-fg underline underline-offset-4 hover:text-accent">
              All residential services
            </Link>{' '}
            ·{' '}
            <Link to="/commercial" className="text-fg underline underline-offset-4 hover:text-accent">
              Commercial cleaning
            </Link>
          </p>
        </div>
      </section>

      <Contact />
    </>
  )
}
