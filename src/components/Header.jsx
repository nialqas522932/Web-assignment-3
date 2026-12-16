import uetLogo from '../assets/Uet.png'
import { mainLinks, utilityLinks } from '../data/navigationLinks'

function HeaderLink({ href, children, className, active = false }) {
  const external = !href.startsWith('https://web.uettaxila.edu.pk')
  const classes = [className, active ? 'active' : ''].filter(Boolean).join(' ')
  return (
    <a
      href={href}
      className={classes || undefined}
      aria-current={active ? 'page' : undefined}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-container d-flex">
        <div className="logo-area d-flex align-items-center">
          <img src={uetLogo} alt="UET Taxila Logo" className="logo" />
          <div className="site-title">
            <span className="title-line1">University of Engineering and Technology,</span>
            <span className="title-line2">Taxila</span>
          </div>
        </div>

        <nav className="utility-nav" aria-label="Utility navigation">
          {utilityLinks.map((link) => (
            <HeaderLink key={link.label} href={link.href}>
              {link.label === 'IT Services' ? <>IT<br />Services</> : link.label === 'Library iPortal' ? <>Library<br />iPortal</> : link.label}
            </HeaderLink>
          ))}
        </nav>
      </div>

      <nav className="main-nav d-flex" aria-label="Main navigation">
        {mainLinks.map((link) => (
          link.href
            ? <HeaderLink key={link.label} href={link.href} active={link.active}>{link.label}</HeaderLink>
            : <span key={link.label} className="nav-unavailable" aria-disabled="true">{link.label}</span>
        ))}
      </nav>
    </header>
  )
}

export default Header
