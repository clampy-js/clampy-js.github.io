import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaypal } from '@fortawesome/free-brands-svg-icons'

const Footer = () => (
  <footer id="footer" className="site-footer">
    <div className="footer-motif" aria-hidden="true"><i></i><i></i><i></i></div>
    <div className="footer-grid">
      <div>
        <p className="section-note">Keep the line moving</p>
        <h2>Support this project.</h2>
      </div>
      <div>
        <p>Clampy-js is not free to develop. You can help these projects and say “thank you” with a small donation.</p>
        <a href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=EZ3DPQWMXPZW4&source=url" className="button"><FontAwesomeIcon icon={faPaypal} /> Make a donation</a>
      </div>
    </div>
    <div className="footer-bottom">
      <a href="https://github.com/clampy-js">© Clampy-js</a>
      <span>Built for the moments when text goes too far.</span>
    </div>
  </footer>
)

export default Footer
