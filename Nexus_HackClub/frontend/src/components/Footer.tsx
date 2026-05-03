import './Footer.css'

export function Footer() {
  return (
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">⚡ NEXUS</span>
          <p>A student-run hack club building cool stuff and having fun doing it.</p>
          <p style="margin-top:8px;font-size:0.8rem">Part of the global <a href="https://hackclub.com" target="_blank" rel="noopener">Hack Club</a> network.</p>
        </div>
        <div class="footer-links">
          {[
            { head:'Club',    links:['About','Team','Members','Contact'] },
            { head:'Build',   links:['Projects','Events','Workshops','Hackathons'] },
            { head:'Connect', links:['Discord','GitHub','Twitter','Newsletter'] },
          ].map(col => (
            <div key={col.head}>
              <h4 class="footer-col-head">{col.head}</h4>
              <ul>{col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Nexus Hack Club · Built with ❤️ by members</span>
        <span class="animate-wiggle" style="display:inline-block">🚀</span>
      </div>
    </footer>
  )
}
