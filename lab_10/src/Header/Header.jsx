import './Header.css'
import logo from '../assets/logo.png'

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Contact', '#contact'],
  ['Book Collection', '#collection'],
  ['featured', '#featured'],
  ['Store', '#collection'],
]

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Book Store home">
      <img src={logo} alt="logo" />
    </a>
  )
}

function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="main-navigation" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <button
          className="cart-button"
          type="button"
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span className="cart-count" aria-live="polite">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}

export default Header