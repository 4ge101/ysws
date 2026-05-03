import './Events.css'

const events = [
  { date:{d:'4', m:'MON'},  title:'Lock-In Night 🔐',   desc:'All night coding session! Build whatever you want.', time:'10 PM – 4 AM', type:'Online',    color:'var(--orange)' },
  { date:{d:'7', m:'THU'},  title:'AI Workshop 🤖',      desc:'Intro to LLMs and building AI-powered apps.',       time:'5 PM – 7 PM',  type:'In-Person', color:'var(--blue)' },
  { date:{d:'8', m:'FRI'},  title:'Project Showcase 🎉', desc:"Show off what you've been building this month!",    time:'6 PM – 9 PM',  type:'Hybrid',    color:'var(--green)' },
  { date:{d:'15',m:'SAT'},  title:'Mini Hackathon ⚡',   desc:'8-hour hackathon with themes, prizes, and pizza.',   time:'9 AM – 5 PM',  type:'In-Person', color:'var(--purple)' },
]

export function Events() {
  return (
    <section class="section" id="events">
      <div class="container">
        <span class="tag" style="background:var(--green)">Upcoming Events 🗓️</span>
        <h2 class="section-title" style="margin-top:16px">What's Happening</h2>
        <p class="section-sub">Join us for workshops, hackathons, and late-night coding sessions!</p>
        <div class="events-list">
          {events.map((e, i) => (
            <div class="event-card card" key={e.title} style={`animation-delay:${i*0.08}s`}>
              <div class="event-date" style={`background:${e.color}`}>
                <span class="event-day">{e.date.d}</span>
                <span class="event-mon">{e.date.m}</span>
              </div>
              <div class="event-info">
                <h3 class="event-title">{e.title}</h3>
                <p class="event-desc">{e.desc}</p>
                <div class="event-meta">
                  <span>⏰ {e.time}</span>
                  <span class="tag" style={`background:${e.color}22; border-color:${e.color}`}>{e.type}</span>
                </div>
              </div>
              <a href="#" class="btn btn-dark event-btn">RSVP →</a>
            </div>
          ))}
        </div>
        <div style="text-align:center; margin-top:40px">
          <a href="#" class="btn btn-orange">All Events 📅</a>
        </div>
      </div>
    </section>
  )
}
