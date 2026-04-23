'use client'

import MenuIcon from '@/components/icons/MenuIcon'
import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { NAV_LINK_URL } from '@/lib/constants'
import { X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ChatIcon from './icons/ChatIcon'

const NavLink = ({
  href,
  children,
  pathname,
  handleCloseMenu = () => {},
}: {
  href: string
  children: React.ReactNode
  pathname: string
  handleCloseMenu?: () => void
}) => {
  const isActive =
    pathname === NAV_LINK_URL.HOME
      ? href === NAV_LINK_URL.HOME
      : pathname.startsWith(href) && href !== NAV_LINK_URL.HOME

  return (
    <Link
      href={href}
      className={`flex items-center gap-2 px-4 py-3 transition-colors ${
        isActive ? 'text-primary md:border-primary md:border-b-2' : 'hover:text-primary'
      }`}
      onClick={handleCloseMenu}
    >
      {isActive && <Image src="/icons/icon.svg" alt="empwr icon" width={24} height={24} />}
      {children}
    </Link>
  )
}

export default function Header() {
  const pathname = usePathname()
  const isLandingPage = pathname === '/'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (isMobileMenuOpen) {
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden'
      // Trigger fade-in animation after a brief delay to ensure initial render
      requestAnimationFrame(() => {
        setIsAnimating(true)
      })
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const handleCloseMenu = () => {
    // Trigger fade-out animation
    setIsAnimating(false)
    // Wait for animation to complete before unmounting
    setTimeout(() => {
      setIsMobileMenuOpen(false)
      document.body.style.overflow = 'unset'
    }, 200) // Match the transition duration
  }

  return (
    <>
      <div className={isLandingPage ? 'absolute inset-x-0 top-0 z-40' : 'relative'}>
        <Container>
          <header className="h-[88px] w-full bg-transparent text-white md:h-[134px]">
            <div className="mx-auto flex h-full items-center justify-between">
              <div className="mt-2 shrink-0 md:mt-0">
                <Link href={NAV_LINK_URL.HOME}>
                  <Image
                    src="/images/logo-orange.svg"
                    alt="Empwr Logo"
                    width={192}
                    height={46}
                    priority
                  />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden flex-row items-center gap-8 md:flex">
                <NavLink href={NAV_LINK_URL.CREATORS} pathname={pathname}>
                  <Typography variant="titleSm">Creators</Typography>
                </NavLink>

                <NavLink href={NAV_LINK_URL.WORK} pathname={pathname}>
                  <Typography variant="titleSm">Work</Typography>
                </NavLink>

                <NavLink href={NAV_LINK_URL.ABOUT} pathname={pathname}>
                  <Typography variant="titleSm">About</Typography>
                </NavLink>
              </nav>

              {/* Desktop CTA Button */}
              <div className="hidden shrink-0 items-center justify-end md:flex md:min-w-[192px]">
                <Button size="sm" asChild>
                  <Link href={NAV_LINK_URL.CONTACT}>Get in touch</Link>
                </Button>
              </div>

              {/* Mobile Hamburger Menu Button */}
              <div className="flex flex-row items-center gap-6 md:hidden">
                <Link href={NAV_LINK_URL.CONTACT}>
                  <ChatIcon className="size-6 fill-orange-100" />
                </Link>
                <Button
                  className="hover:fill-primary focus:fill-primary rounded-xl fill-white"
                  size="icon-md"
                  variant="ghost"
                  onClick={() => setIsMobileMenuOpen(true)}
                  aria-label="Open menu"
                >
                  <MenuIcon className="size-6" />
                </Button>
              </div>
            </div>
          </header>
        </Container>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className={`fixed inset-0 z-50 flex flex-col bg-black transition-opacity duration-500 ease-in-out md:hidden ${
            isAnimating ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Close Button - Top Right */}
          <div className="flex justify-end p-6">
            <Button
              size="icon-md"
              variant="ghost"
              onClick={handleCloseMenu}
              aria-label="Close menu"
            >
              <X className="size-6" />
            </Button>
          </div>

          {/* Centered Navigation */}
          <nav className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
            <NavLink href={NAV_LINK_URL.HOME} pathname={pathname} handleCloseMenu={handleCloseMenu}>
              <Typography variant="headlineLg">Home</Typography>
            </NavLink>

            <NavLink
              href={NAV_LINK_URL.CREATORS}
              pathname={pathname}
              handleCloseMenu={handleCloseMenu}
            >
              <Typography variant="headlineLg">Creators</Typography>
            </NavLink>

            <NavLink href={NAV_LINK_URL.WORK} pathname={pathname} handleCloseMenu={handleCloseMenu}>
              <Typography variant="headlineLg">Work</Typography>
            </NavLink>

            <NavLink
              href={NAV_LINK_URL.ABOUT}
              pathname={pathname}
              handleCloseMenu={handleCloseMenu}
            >
              <Typography variant="headlineLg">About</Typography>
            </NavLink>
          </nav>
        </div>
      )}
    </>
  )
}
