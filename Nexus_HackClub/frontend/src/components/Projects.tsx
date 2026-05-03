import './Projects.css'

const projects = [
  { title: 'NexBot',    desc: 'AI-powered Discord bot for our community.',          emoji: '🤖', color: 'var(--blue)',   tags: ['Python','AI','Discord'],  author: 'Alex Chen' },
  { title: 'EduPath',   desc: 'Learning roadmap generator for students.',           emoji: '📚', color: 'var(--green)',  tags: ['React','Node','DB'],      author: 'Priya Sharma' },
  { title: 'PixelDraw', desc: 'Real-time collaborative pixel art editor.',          emoji: '🎨', color: 'var(--pink)',   tags: ['Canvas','WebSockets'],    author: 'Jordan Lee' },
  { title: 'HackMap',   desc: 'Find hackathons near you on an interactive map.',   emoji: '🗺️', color: 'var(--orange)', tags: ['Maps','React','API'],     author: 'Sam Rivera' },
  { title: 'TypeRace',  desc: 'Multiplayer typing race game for coders.',           emoji: '⌨️', color: 'var(--purple)', tags: ['WebSockets','Game'],      author: 'Mia Tanaka' },
  { title: 'DevDeck',   desc: 'Showcase your projects with a beautiful portfolio.', emoji: '🃏', color: 'var(--yellow)', tags: ['Next.js','DB'],           author: 'Chris Park' },
]

export function Projects() {
  return (
    <section class="section projects" id="projects">
      <div class="container">
        <span class="tag" style="background:var(--orange);color:#fff">What We Ship 🚀</span>
        <h2 class="section-title" style="margin-top:16px">Projects Showcase</h2>
        <p class="section-sub">Real things built by real students. From ideas to shipped products!</p>
        <div class="projects-grid">
          {projects.map((p, i) => (
            <div class="project-card card" key={p.title} style={`animation-delay:${i*0.08}s; --accent:${p.color}`}>
              <div class="project-emoji">{p.emoji}</div>
              <h3 class="project-title">{p.title}</h3>
              <p class="project-desc">{p.desc}</p>
              <div class="project-tags">
                {p.tags.map(t => <span class="tag" key={t} style={`background:${p.color}22; border-color:${p.color}`}>{t}</span>)}
              </div>
              <div class="project-footer">
                <span class="project-author">by {p.author}</span>
                <a href="#" class="btn" style="padding:6px 14px; font-size:0.85rem">View →</a>
              </div>
            </div>
          ))}
        </div>
        <div style="text-align:center; margin-top:40px">
          <a href="#" class="btn btn-dark">See All Projects 🗂️</a>
        </div>
      </div>
    </section>
  )
}
