import * as React from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [active, setActive] = React.useState('home')
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-lg shadow-black/10'
          : 'bg-[#0F172A]',
      )}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 sm:h-[72px]">
        <a
          href="#home"
          className="text-white font-bold text-base sm:text-lg tracking-tight"
        >
          Avuzwa <span className="text-[#C9A227]">Sidliki</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {SECTIONS.slice(0, -1).map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={cn(
                  'text-sm font-medium transition-colors relative py-2',
                  active === section.id
                    ? 'text-[#2A7F8E]'
                    : 'text-white/80 hover:text-white',
                )}
              >
                {section.label}
                {active === section.id && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#2A7F8E] rounded-full" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center rounded-md bg-[#2A7F8E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#246e7b]"
        >
          Let's Connect
        </a>

        <button
          aria-label="Toggle navigation menu"
          className="lg:hidden text-white p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#0F172A] border-t border-white/10 px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-1">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block py-3 text-base font-medium border-b border-white/5',
                    active === section.id ? 'text-[#2A7F8E]' : 'text-white/85',
                  )}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
