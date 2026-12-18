import Link from 'next/link';
import { PageHero, Section } from '../../components/Section';
import SelectedCandidatesTable from '../../components/SelectedCandidatesTable';

export const metadata = {
  title: 'Open Calls',
  description: 'Open calls, competitions and award nominations from the School of Innovation & Entrepreneurship, IIT Madras.',
};

export default function OpenCalls() {
  return (
    <>
      <PageHero
        kicker="Open Calls"
        title="Calls, competitions & nominations"
        lead="Active and upcoming opportunities across the SIE ecosystem — applications, awards and challenges."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <a
            href="https://wsai.iitm.ac.in/aistudio/"
            rel="noopener"
            target="_blank"
            className="card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-ink/50">WSAI × SIE × IIT Madras Incubation Cell</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">AI Venture Studio</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              We co-build AI, ML, and data science ventures from research and talent — from idea to pilot, and from pilot to scale.
            </p>
            <span className="btn-ghost mt-5">Visit the studio ↗</span>
          </a>
        <div id="ms-jan-2027-results" className="card scroll-mt-28 md:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag bg-emerald-500/15 text-emerald-700">Results announced</span>
              <span className="tag bg-navy/10 text-navy">Closed</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">MS (Entrepreneurship) — January 2027 cohort</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              The selection results for the January 2027 cohort of MS (Entrepreneurship) have been announced.
              Congratulations to the following selected candidates:
            </p>
            <SelectedCandidatesTable />
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/programs/ms/" className="btn-ghost">Programme details</Link>
              <Link href="/startups/#scholars" className="btn-ghost">Meet the MS(E) scholars</Link>
            </div>
          </div>
        <div className="card ">
            {/* <span className="tag bg-emerald-500/15 text-emerald-700">Applications open · closes 28th September</span> */}
            <span className="tag bg-navy/10 text-navy">Closed</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">Tech Pioneer Grant 2026 - Social Entrepreneurship in Energy Catalyst</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              A grant call for Energy Technology, Energy Infrastructure, Resource Efficiency and Carbon Utilisation ventures .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {/* <a href="https://venturearch.org/apply/sie/6aaa6d947a1e240d3d50f31c" rel="noopener" target="_blank" className="btn-primary">Apply now ↗</a> */}
              <Link href="https://www.venturearch.org/chevron-iitm-energy-incubation" className="btn-ghost">Programme details</Link>
            </div>
          </div>
          <div className="card ">
            {/* <span className="tag bg-emerald-500/15 text-emerald-700">Applications open · closes 15th September</span> */}
            <span className="tag bg-navy/10 text-navy">Closed</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">MC²⁺ Ignite — Cohort 1</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              India's energy accelerator for deep-tech founders — up to ₹2 crore in convertible funding,
              labs and pilot pathways at the PSU energy majors. Organised by IIT Madras with the MC²⁺ Foundation.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {/* <a href="https://app.mc2plus.in/ext/form/24027/1/apply?source=IIT%20Madras&medium=NIL" rel="noopener" target="_blank" className="btn-primary">Apply now ↗</a> */}
              <Link href="/studios/energy/" className="btn-ghost">Programme details</Link>
            </div>
          </div>
          <div className="card">
            <span className="tag bg-navy/10 text-navy">Closed</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">Tech Pioneer Grant 2026 — DeepTech</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              A grant call for DeepTech ventures — up to ₹6 lakh through pre-incubation at Nirmaan and up to ₹20 lakh through incubation at the IIT Madras Incubation Cell.
            </p>
          </div>
          <div className="card ">
            {/* <span className="tag bg-emerald-500/15 text-emerald-700">Applications open · closes 10th September</span> */}
            <span className="tag bg-navy/10 text-navy">Closed</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">Tech Pioneer Grant 2026</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              A grant call for agritech, climatetech, and fintech ventures — funding up to ₹5L through
              pre-incubation and up to ₹20L through incubation.
            </p>
            {/* <a href="https://www.venturearch.org/apply/sie/6a698f413973750db248cd3b " rel="noopener" target="_blank" className="btn-primary mt-5">Apply on VentureArch ↗</a> */}
          </div>
          <div className="card">
            <span className="tag bg-navy/10 text-navy">Closed</span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy">MS (Entrepreneurship) — July 2026 cohort</h2>
            <p className="mt-3 leading-relaxed text-ink/70">
              Admissions for the July 2026 cohort are closed. Check back for the next cycle, and meet the
              scholars currently building ventures in the programme.
            </p>
            <Link href="/startups/#scholars" className="btn-ghost mt-5">Meet the MS(E) scholars</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
