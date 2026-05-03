import './About.css'

const values = [
  { emoji: '🛠️', title: 'Build Things', desc: 'We make real projects, not just tutorials. Ship fast, learn faster.' },
  { emoji: '🤝', title: 'Community First', desc: 'Everyone belongs here. Beginners to experts — all welcome.' },
  { emoji: '🌍', title: 'Open Source', desc: 'Everything we build is shared freely with the world.' },
  { emoji: '🎉', title: 'Have Fun', desc: 'Coding is more fun with friends. We make learning an adventure.' },
]

export function About() {
  return (
    <section class="section about" id="about">
      <div class="container">
        <div class="about-grid">
          <div class="about-text">
            <span class="tag" style="background:var(--yellow)">Who We Are 🌟</span>
            <h2 class="section-title" style="margin-top:16px">We're Nexus Hack Club</h2>
            <p>Nexus is a student-run coding club where we build projects, run hackathons, and help each other grow as developers and creators. Part of the global Hack Club network — over 50,000 students worldwide!</p>
            <p style="margin-top:16px">Whether you want to build your first website, create a game, dive into AI, or just hang out with other curious people — you're in the right place.</p>
            <a href="#join" class="btn btn-orange" style="margin-top:24px; display:inline-block">Join the Club 🎒</a>
          </div>
          <div class="about-values">
            {values.map((v, i) => (
              <div class="value-card card" key={v.title} style={`animation-delay:${i * 0.1}s`}>
                <span class="value-emoji">{v.emoji}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
