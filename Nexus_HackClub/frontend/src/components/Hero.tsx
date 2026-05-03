import './Hero.css'

export function Hero() {
  return (
    <section class="hero" id="home">
      <div class="blob blob-1" />
      <div class="blob blob-2" />
      <div class="blob blob-3" />
      <div class="container hero-inner">
        <div class="hero-badge animate-pop">
          <span class="green-dot" /> 42 members coding right now!
        </div>
        <h1 class="hero-title animate-fadeInUp">
          Welcome to<br />
          <span class="hero-title-accent">Nexus</span>{' '}
          <span class="hero-title-sub">Hack Club</span> ⚡
        </h1>
        <p class="hero-desc animate-fadeInUp" style="animation-delay:0.1s">
          A community of student builders, hackers, and makers. We ship projects,
          run hackathons, and learn together. No experience needed — just curiosity!
        </p>
        <div class="hero-actions animate-fadeInUp" style="animation-delay:0.2s">
          <a href="#join" class="btn btn-orange">Join for Free 🚀</a>
          <a href="#projects" class="btn btn-dark">See Projects</a>
        </div>
        <div class="hero-stats animate-fadeInUp" style="animation-delay:0.3s">
          {[
            { n: '120+', label: 'Members' },
            { n: '40+',  label: 'Projects' },
            { n: '8',    label: 'Hackathons' },
            { n: '∞',    label: 'Fun' },
          ].map(s => (
            <div class="hero-stat" key={s.label}>
              <span class="hero-stat-n">{s.n}</span>
              <span class="hero-stat-l">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div class="hero-mascot animate-bounce">🤖</div>
    </section>
  )
}
