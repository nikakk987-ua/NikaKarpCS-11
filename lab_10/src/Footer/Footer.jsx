import { Brand } from '../Header/Header'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <Brand />
        <div className="footer-columns">
          <section>
            <h2>Address</h2>
            <p>Leaf &amp; Letter Books<br />148 Willow Street<br />Portland, OR 97205</p>
          </section>
          <section>
            <h2>Opening Hours</h2>
            <p>Monday–Friday: 9:00 AM–7:00 PM<br />Saturday: 10:00 AM–6:00 PM<br />Sunday: 11:00 AM–5:00 PM</p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>Phone: +1 503 555 0148<br />Email: hello@leafandletterbooks.com</p>
          </section>
          <section>
            <h2>Send Us a Message</h2>
            <p>Looking for a gift, planning a book-club order, or interested in an upcoming event?</p>
          </section>
        </div>
      </div>
    </footer>
  )
}

export default Footer