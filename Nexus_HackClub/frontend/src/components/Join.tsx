import { useState } from 'preact/hooks'
import './Join.css'

export function Join() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', skills:'', reason:'' })

  if (submitted) {
    return (
      <section class="section join" id="join">
        <div class="container join-inner">
          <div class="join-success animate-pop">
            <div style="font-size:5rem">🎉</div>
            <h2>You're In!</h2>
            <p>Welcome to Nexus Hack Club, {form.name}! We'll reach out to {form.email} soon.</p>
            <a href="#home" class="btn btn-orange" style="margin-top:16px">Back to Home</a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section class="section join" id="join">
      <div class="container join-inner">
        <div class="join-left">
          <span class="tag" style="background:var(--green)">Join Us! 🙌</span>
          <h2 style="margin-top:16px; font-size:2.4rem">Become a Member</h2>
          <p>No experience needed. Just bring your curiosity and a love for building things!</p>
          <ul class="join-perks">
            {['Access to all workshops & events','Join our private Discord','Showcase your projects','Mentorship from senior members','Free Hack Club merch!'].map(p => (
              <li key={p}><span>✅</span> {p}</li>
            ))}
          </ul>
        </div>
        <form class="join-form card" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
          <h3>Registration Form</h3>
          {[
            { label:'Your Name', key:'name',   type:'text',  placeholder:'e.g. Alex Chen' },
            { label:'Email',     key:'email',  type:'email', placeholder:'you@school.edu' },
            { label:'Skills',    key:'skills', type:'text',  placeholder:'Python, web design...' },
          ].map(f => (
            <div class="form-group" key={f.key}>
              <label>{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} required
                value={(form as any)[f.key]}
                onInput={(e:any) => setForm(p => ({...p,[f.key]:e.target.value}))} />
            </div>
          ))}
          <div class="form-group">
            <label>Why do you want to join?</label>
            <textarea placeholder="Tell us about yourself..." rows={3} required
              value={form.reason}
              onInput={(e:any) => setForm(p => ({...p,reason:e.target.value}))} />
          </div>
          <button type="submit" class="btn btn-orange" style="width:100%;font-size:1.1rem;padding:14px">
            Join Nexus 🚀
          </button>
        </form>
      </div>
    </section>
  )
}
