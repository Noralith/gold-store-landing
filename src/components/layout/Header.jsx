import useActiveSection from '../../hooks/useActiveSection'
import { useEffect, useState } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import Container from './Container'
import { navigationItems } from '../../data/navigation'

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
const activeSection = useActiveSection()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleNavigation = () => {
  setIsMenuOpen(false)
}

  return (
    <header
      className={`
        sticky
        top-0
        z-50
        w-full
        bg-background
        transition-shadow
        duration-(--motion-normal)
        ${isScrolled ? 'shadow-header' : ''}
      `}
    >
      <Container>
        <div
          className="
            flex
            h-18
            items-center
            justify-between
            border-b-2
            border-divider
            lg:h-26.5
          "
        >
          {/* Desktop Navigation */}

          <nav
            aria-label="منوی اصلی"
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-[32px]">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavigation}
                    aria-current={
                      activeSection === item.id
                        ? 'location'
                        : undefined
                    }
                    className={`
                      inline-flex
                      items-center
                      min-h-11
                      text-base
                      font-medium
                      leading-8
                      transition-colors
                      duration-(--motion-normal)
                      ease-standard
                      hover:text-primary-hover
                      ${
                        activeSection === item.id
                          ? 'text-primary-active'
                          : 'text-foreground'
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}

          <button
            type="button"
            className="
              flex
              size-11
              items-center
              justify-center
              text-primary-active
              lg:hidden
            "
            aria-label={
              isMenuOpen ? 'بستن منو' : 'باز کردن منو'
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={26} strokeWidth={1.7} />
            ) : (
              <Menu size={26} strokeWidth={1.7} />
            )}
          </button>

          {/* Contact Information */}

          <div
            className="
              flex
              items-center
              gap-2.5
              text-foreground
            "
          >
            <Phone
              size={22}
              strokeWidth={1.6}
              className="text-primary"
              aria-hidden="true"
            />

            <span className="hidden text-base sm:inline">
              شماره تماس :
            </span>

            <span
              dir="ltr"
              className="text-base font-medium"
            >
              ۰۹۰۱۱۱۱۱۱۱۱
            </span>
          </div>
        </div>

        {/* Mobile Navigation */}

        <nav
          id="mobile-navigation"
          aria-label="منوی موبایل"
          className={`
            border-divider
            bg-background
            lg:hidden
            ${isMenuOpen ? 'block border-b py-md' : 'hidden'}
          `}
        >
          <ul className="flex flex-col gap-sm">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleNavigation}
                  aria-current={
                    activeSection === item.id
                      ? 'location'
                      : undefined
                  }
                  className={`
                    flex
                    min-h-[48px]
                    items-center
                    text-base
                    font-medium
                    transition-colors
                    duration-(--motion-normal)
                    ${
                      activeSection === item.id
                        ? 'text-primary-active'
                        : 'text-foreground'
                    }
                  `}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
