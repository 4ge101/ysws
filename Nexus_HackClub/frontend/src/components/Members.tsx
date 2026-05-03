import { useState } from 'preact/hooks'
import './Members.css'

const allMembers = [
  { name: 'Alex Chen',    role: 'admin',     emoji: '👑', skills: ['React','Python','AI'] },
  { name: 'Priya Sharma', role: 'organizer', emoji: '🎯', skills: ['Design','CSS','Figma'] },
  { name: 'Jordan Lee',   role: 'admin',     emoji: '⚙️', skills: ['Rust','Go','DevOps'] },
  { name: 'Sam Rivera',   role: 'organizer', emoji: '🎪', skills: ['Node.js','Events','UX'] },
  { name: 'Mia Tanaka',   role: 'member',    emoji: '🌸', skills: ['ML','Python','Data'] },
  { name: 'Chris Park',   role: 'member',    emoji: '🎮', skills: ['Unity','C#','Games'] },
  { name: 'Zoe Williams', role: 'member',    emoji: '🦋', skills: ['Web','Vue','Tailwind'] },
  { name: 'Kai Nguyen',   role: 'member',    emoji: '🐉', skills: ['Kotlin','Android'] },
  { name: 'Leo Martins',  role: 'member',    emoji: '🦁', skills: ['Swift','iOS','Apple'] },
]

const roleColors: Record<string,string> = {
  admin: 'var(--orange)', organizer: 'var(--purple)', member: 'var(--blue)',
}

export function Members() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const shown = allMembers.filter(m => {
    const q = search.toLowerCase()
    return (m.name.toLowerCase().includes(q) || m.skills.some(s => s.toLowerCase().includes(q)))
      && (filter === 'all' || m.role === filter)
  })

  return (
    <section class="section members" id="members">
      <div class="container">
        <span class="tag" style="background:var(--blue);color:#fff">Directory 👥</span>
        <h2 class="section-title" style="margin-top:16px">Member Directory</h2>
        <p class="section-sub">Find fellow builders, filter by role or skill.</p>
        <div class="members-controls">
          <input class="search-input" type="text" placeholder="🔍 Search by name or skill..."
            value={search} onInput={(e:any) => setSearch(e.target.value)} />
          <div class="role-filters">
            {['all','admin','organizer','member'].map(r => (
              <button key={r} class={`btn ${filter===r?'btn-dark':''}`}
                style="text-transform:capitalize" onClick={() => setFilter(r)}>{r}</button>
            ))}
          </div>
        </div>
        <div class="members-grid">
          {shown.map(m => (
            <div class="member-card card" key={m.name}>
              <div class="member-avatar">{m.emoji}</div>
              <div class="member-info">
                <span class="member-name">{m.name}</span>
                <span class="tag" style={`background:${roleColors[m.role]}33; border-color:${roleColors[m.role]}`}>{m.role}</span>
              </div>
              <div class="member-skills">
                {m.skills.map(s => <span class="tag" key={s} style="font-size:0.7rem">{s}</span>)}
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <div style="grid-column:1/-1;text-align:center;padding:48px;color:#888;font-family:var(--font-title);font-size:1.5rem">
              No members found 😅
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
