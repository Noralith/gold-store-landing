
import {
  Camera,
  ShieldCheck,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'

import '../../styles/footer.css'

function Footer() {
  const navigation = [
    { label: 'صفحه اصلی', href: '#home' },
    { label: 'امکانات و قابلیت‌ها', href: '#features' },
    { label: 'درباره ما', href: '#about' },
    { label: 'تماس با ما', href: '#contact' },
  ]

  const socialLinks = [
    {
      label: 'اینستاگرام',
      href: 'https://instagram.com/your_username',
      icon: Camera,
    },
    {
      label: 'نشان اعتبار',
      href: '#',
      icon: ShieldCheck,
    },
    {
      label: 'واتساپ',
      href: 'https://wa.me/989000000000',
      icon: MessageCircle,
    },
    {
      label: 'تماس تلفنی',
      href: 'tel:02100000000',
      icon: Phone,
    },
    {
      label: 'تلگرام',
      href: 'https://t.me/your_username',
      icon: Send,
    },
  ]

  return (
    <footer
      id="contact"
      className="site-footer"
      dir="rtl"
    >
      <div className="site-footer__inner">

        <nav
          className="site-footer__navigation"
          aria-label="ناوبری فوتر"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="site-footer__phone"
          href="tel:02100000000"
          dir="rtl"
        >
          <Phone size={15} strokeWidth={1.7} />
          <span>شماره تماس: ۰۲۱۰۰۰۰۰۰۰۰</span>
        </a>

        <div className="site-footer__socials">
          {socialLinks.map((item) => {
            const Icon = item.icon

            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                target={
                  item.href.startsWith('https://')
                    ? '_blank'
                    : undefined
                }
                rel={
                  item.href.startsWith('https://')
                    ? 'noopener noreferrer'
                    : undefined
                }
              >
                <Icon size={20} strokeWidth={1.8} />
              </a>
            )
          })}
        </div>

      </div>
    </footer>
  )
}

export default Footer
