export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">RemoteSkill Match</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop analysis paralysis from infinite job board scrolling</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Career changers with zero remote work experience (former teachers, retail workers, nurses, admin staff) aged 25-45 seeking their first online role who escape commute/office politics</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Career changers with zero remote work experience (former teachers, retail workers, nurses, admin staff) aged 25-45 seeking their first online role</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Analysis paralysis from infinite job board scrolling</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Transferable skills assessment engine (checkbox matrix mapping soft/hard skills to remote job categories)</h3><p className="text-slate-400 text-sm">Streamline your workflow with transferable skills assessment engine (checkbox matrix mapping soft/hard skills to remote job categories).</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Three-job matching algorithm (rule-based filter selecting only the highest-probability matches from database of 50+ remote role types)</h3><p className="text-slate-400 text-sm">Streamline your workflow with three-job matching algorithm (rule-based filter selecting only the highest-probability matches from database of 50+ remote role types).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Vetted platform database with difficulty ratings (stores 200+ platforms categorized by entry-barrier: \'Easy Start\' vs \'Experience Required\')</h3><p className="text-slate-400 text-sm">Streamline your workflow with vetted platform database with difficulty ratings (stores 200+ platforms categorized by entry-barrier: \'easy start\' vs \'experience required\').</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">RemoteSkill Match</h2><p className="text-slate-300 mb-6">Interactive wizard that analyzes your transferable skills and outputs exactly 3 viable remote job types with vetted plat</p></div></section>
    </main>
  );
}
