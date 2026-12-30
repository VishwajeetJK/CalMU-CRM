const STUDENT_PORTAL =
  'https://sisstudentsts-307.campusnet.net/Login.aspx?ReturnUrl=%2f%3fwa%3dwsignin1.0%26wtrealm%3dhttps%253a%252f%252fmy.calmu.edu%252f%26wct%3d2023-10-27T17%253a38%253a11Z%26wctx%3drm%253d0%2526id%253dpassive%2526ru%253dsecure%252fstudent%252fstuportal.aspx%26wreply%3dhttps%253a%252f%252fmy.calmu.edu%252f%26AppType%3dPortal%26Role%3dSTUDENT&wa=wsignin1.0&wtrealm=https%3a%2f%2fmy.calmu.edu%2f&wct=2023-10-27T17%3a38%3a11Z&wctx=rm%3d0%26id%3dpassive%26ru%3dsecure%2fstudent%2fstuportal.aspx&wreply=https%3a%2f%2fmy.calmu.edu%2f&AppType=Portal&Role=STUDENT'

const COLUMNS = [
  [
    { label: 'Student Portal', href: STUDENT_PORTAL },
    { label: 'Mission', href: 'https://www.calmu.edu/our-mission' },
    { label: 'Office of the President', href: 'https://www.calmu.edu/office-of-the-president' },
    { label: 'University Catalog', href: 'https://www.calmu.edu/university-catalog' },
    { label: 'Library', href: 'https://www.calmu.edu/library' },
  ],
  [
    { label: 'Campus Life', href: 'https://www.calmu.edu/campus-life' },
    { label: 'Moodle', href: 'https://online.calmu.edu/' },
    { label: 'Contact Us', href: 'https://www.calmu.edu/contact' },
    { label: 'Athletics', href: 'https://www.calmu.edu/athletics' },
    { label: 'Consumer Reporting & Title IX', href: 'https://www.calmu.edu/consumer-reporting' },
  ],
  [
    { label: 'DEAC Student Achievement', href: 'https://www.calmu.edu/deac-reports' },
    { label: 'FAQs', href: 'https://www.calmu.edu/faq' },
    { label: 'Housing', href: 'https://www.calmu.edu/housing' },
    { label: 'News', href: 'https://www.calmu.edu/news' },
  ],
]

export function Footer() {
  return (
    <footer className="calmu-footer">
      <div className="calmu-footer-main">
        <div className="calmu-footer-brand">
          <a href="https://www.calmu.edu/" target="_blank" rel="noreferrer">
            <img src="/calmu-logo.svg" alt="California Miramar University" />
          </a>
          <p>Contact Us:</p>
          <p>(858) 653 - 3000</p>
          <p>
            <a href="mailto:info@calmu.edu">info@calmu.edu</a>
          </p>
          <p>© 2026 California Miramar University. All rights reserved.</p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column[0].label} className="calmu-footer-nav">
            {column.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="calmu-footer-bar">
        <div className="calmu-footer-legal">
          <a href="https://www.calmu.edu/terms" target="_blank" rel="noreferrer">
            Terms and Services
          </a>
          <a href="https://www.calmu.edu/privacy-policy" target="_blank" rel="noreferrer">
            Privacy Policy
          </a>
        </div>
        <div className="calmu-footer-social">
          <a
            href="https://www.facebook.com/CaliforniaMiramarUniversity/"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow us on Facebook"
          >
            <svg viewBox="0 0 264 512" aria-hidden="true">
              <path d="M76.7 512V283H0v-91h76.7v-71.7C76.7 42.4 124.3 0 193.8 0c33.3 0 61.9 2.5 70.2 3.6V85h-48.2c-37.8 0-45.1 18-45.1 44.3V192H256l-11.7 91h-73.6v229" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/californiamiramar/"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow us on Instagram"
          >
            <svg viewBox="0 0 448 512" aria-hidden="true">
              <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2 147.9 2.1 184.9 0c35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
            </svg>
          </a>
          <a
            href="https://x.com/CalMiramar"
            target="_blank"
            rel="noreferrer"
            aria-label="Follow us on Twitter"
          >
            <svg viewBox="0 0 512 512" aria-hidden="true">
              <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
