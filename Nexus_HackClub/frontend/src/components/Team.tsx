import './Team.css'

const team = [
  { name: 'Alex Chen',    role: 'Club Leader',   emoji: '👑', color: 'var(--orange)', skills: ['React', 'Python', 'AI'] },
  { name: 'Priya Sharma', role: 'Organizer',     emoji: '🎯', color: 'var(--purple)', skills: ['Design', 'CSS', 'Figma'] },
  { name: 'Jordan Lee',   role: 'Tech Lead',     emoji: '⚙️', color: 'var(--blue)',   skills: ['Rust', 'Go', 'DevOps'] },
  { name: 'Sam Rivera',   role: 'Event Manager', emoji: '🎪', color: 'var(--green)',  skills: ['Node.js', 'Events', 'UX'] },
  { name: 'Mia Tanaka',   role: 'Member',        emoji: '🌸', color: 'var(--pink)',   skills: ['ML', 'Python', 'Data'] },
  { name: 'Chris Park',   role: 'Member',        emoji: '🎮', color: 'var(--yellow)', skills: ['Unity', 'C#', 'Games'] },
]

export function Team() {
  return (
    <section class="section" id="team">
      <div class="container">
        <span class="tag" style="background:var(--purple);color:#fff">Meet the Team 👋</span>
        <h2 class="section-title" style="margin-top:16px">The People Behind Nexus</h2>
        <p class="section-sub">Awesome humans building awesome things.</p>
        <div class="team-grid">
          {team.map((m, i) => (
            <div class="team-card card" key={m.name} style={`animation-delay:${i*0.08}s; --accent:${m.color}`}>
              <div class="team-avatar">{m.emoji}</div>
              <h3 class="team-name">{m.name}</h3>
              <span class="team-role tag" style={`background:${m.color}; border-color:var(--border)`}>{m.role}</span>
              <div class="team-skills">
                {m.skills.map(s => <span class="tag" key={s} style="font-size:0.7rem;background:var(--cream)">{s}</span>)}
              </div>
              <div class="team-socials">
                <a href="#" title="GitHub">🐙</a>
                <a href="#" title="Twitter">🐦</a>
                <a href="#" title="LinkedIn">💼</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
