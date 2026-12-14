import { useEffect, useState } from 'react'
import { navigationItems } from '../data/navigation'

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    let frameId = null

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight =
        document.documentElement.scrollHeight

      const headerOffset =
        parseFloat(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--header-offset')
        ) || 104

      // Beginning of the page
      if (scrollPosition <= 5) {
        setActiveSection('home')
        return
      }

      // End of the page
      if (scrollPosition + windowHeight >= documentHeight - 5) {
        setActiveSection('contact')
        return
      }

      let currentSection = 'home'

      for (const item of navigationItems) {
        const section = document.getElementById(item.id)

        if (!section) continue

        const sectionTop =
          section.getBoundingClientRect().top

        if (sectionTop <= headerOffset + 10) {
          currentSection = item.id
        }
      }

      setActiveSection(currentSection)
    }

    const handleScroll = () => {
      if (frameId !== null) return

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection()
        frameId = null
      })
    }

    updateActiveSection()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return activeSection
}

export default useActiveSection
