export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For DevOps &amp; SRE Teams
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Test your incident response playbooks{" "}
          <span className="text-[#58a6ff]">before disasters</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Simulate realistic incidents and walk your team through response procedures. Identify gaps, outdated steps, and bottlenecks before a real outage costs you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Start for $79/mo
          </a>
          <span className="text-[#8b949e] text-sm">No credit card required for trial</span>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📋</div>
            <h3 className="text-white font-semibold mb-2">Upload Runbooks</h3>
            <p className="text-[#8b949e] text-sm">Import your existing playbooks in any format and organize them by incident type and severity.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔥</div>
            <h3 className="text-white font-semibold mb-2">Simulate Incidents</h3>
            <p className="text-[#8b949e] text-sm">Run realistic drills with configurable parameters — database outages, DDoS attacks, data breaches, and more.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-white font-semibold mb-2">Track &amp; Improve</h3>
            <p className="text-[#8b949e] text-sm">Measure response times, flag missing steps, and generate reports to continuously improve your procedures.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
            Most Popular
          </span>
          <h3 className="text-white text-2xl font-bold mb-2">Team Plan</h3>
          <div className="flex items-end justify-center gap-1 mb-4">
            <span className="text-5xl font-bold text-white">$79</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to keep your team prepared</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited runbook uploads",
              "Up to 10 team members",
              "20+ incident scenario templates",
              "Real-time guided walkthroughs",
              "Gap analysis &amp; reports",
              "Slack &amp; PagerDuty integration",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200 text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does the incident simulation work?</h3>
            <p className="text-[#8b949e] text-sm">You configure an incident type and severity, then the app guides your team step-by-step through the matching runbook. It tracks who completed each step, how long it took, and flags any steps that were skipped or took too long.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">What runbook formats are supported?</h3>
            <p className="text-[#8b949e] text-sm">You can upload Markdown, PDF, Confluence exports, and plain text files. The parser extracts steps automatically, and you can edit them in the built-in editor before running simulations.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can we cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your account dashboard with no penalties. Your data is exportable at any time, and you keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} Incident Response Runbook Tester. Built for teams that take reliability seriously.</p>
      </footer>
    </main>
  )
}
