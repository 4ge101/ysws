import { useState } from 'preact/hooks'
import './Contact.css'

export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <section class="section" id="contact">
      <div class="container">
        <span class="tag" style="background:var(--pink)">Say Hello 👋</span>
        <h2 class="section-title" style="margin-top:16px">Contact Us</h2>
        <p class="section-sub">Have questions? Want to collaborate? We'd love to hear from you!</p>
        <div class="contact-grid">
          <div class="contact-info">
            {[
              { emoji:'📧', label:'Email',    val:'hello@nexushackclub.dev' },
              { emoji:'💬', label:'Discord',  val:'discord.gg/nexushack' },
              { emoji:'🐦', label:'Twitter',  val:'@NexusHackClub' },
              { emoji:'📍', label:'Location', val:'Global (Online + IRL)' },
            ].map(c => (
              <div class="contact-item card" key={c.label}>
                <span style="font-size:2rem">{c.emoji}</span>
                <div>
                  <div style="font-family:var(--font-title);font-size:0.85rem;color:#888">{c.label}</div>
                  <div style="font-weight:700">{c.val}</div>
                </div>
              </div>
            ))}
          </div>
          {sent ? (
            <div class="contact-thanks animate-pop">
              <div style="font-size:4rem">📬</div>
              <h3>Message Sent!</h3>
              <p>We'll get back to you soon!</p>
            </div>
          ) : (
            <form class="contact-form card" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              {[
                { label:'Name',    type:'text',  placeholder:'Your name' },
                { label:'Email',   type:'email', placeholder:'your@email.com' },
                { label:'Subject', type:'text',  placeholder:"What's it about?" },
              ].map(f => (
                <div class="form-group" key={f.label}>
                  <label>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} required />
                </div>
              ))}
              <div class="form-group">
                <label>Message</label>
                <textarea placeholder="Hey Nexus! I wanted to say..." rows={4} required />
              </div>
              <button type="submit" class="btn btn-orange" style="width:100%;font-size:1.05rem;padding:12px">
                Send Message 📨
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
