import selectedCandidates from '../data/ms-jan-2027-selected.json';

export default function SelectedCandidatesTable() {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-navy/10 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-navy/10 bg-accent-pale/50 text-xs font-semibold uppercase tracking-wider text-navy/70">
              <th className="w-16 px-4 py-3">S.No.</th>
              <th className="px-4 py-3">Application No.</th>
              <th className="px-4 py-3">Candidate Name</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/10">
            {selectedCandidates.map((c) => (
              <tr key={c.appNo} className="transition hover:bg-accent-pale/25">
                <td className="px-4 py-2.5 font-medium tabular-nums text-ink/60">{c.sno}</td>
                <td className="px-4 py-2.5 font-mono text-xs font-semibold text-navy sm:text-sm">{c.appNo}</td>
                <td className="px-4 py-2.5 font-semibold text-navy">{c.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
