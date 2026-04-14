export default function FormSidebar({ completeness }: { completeness: number }) {
  return (
    <div className="bg-navy/90 text-white p-5 rounded-xl sticky top-24 border border-gold/30 shadow-lg">
      <h3 className="font-bold text-lg mb-2 text-gold">✨ Our Resume Builder delivers results</h3>
      <ul className="space-y-2 text-sm text-light mb-4">
        <li>📈 <span className="font-semibold text-gold">30% Higher chance</span> of getting a job</li>
        <li>⚡ ATS‑friendly templates</li>
        <li>🤖 AI‑powered bullet suggestions (coming soon)</li>
      </ul>
      <div className="border-t border-gold/30 pt-3 mt-2">
        <p className="text-xs">Resume completeness: {completeness}%</p>
        <p className="text-xs text-goldLight mt-1">💡 Tip: Add all sections to reach 100%</p>
      </div>
    </div>
  );
}