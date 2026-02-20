import { useEffect, useState } from 'react'

function useBreakpoint(breakpointWidth: number) {
  const [isBreakpoint, setIsBreakpoint] = useState<boolean>(false)

  useEffect(() => {
    const checkBreakpoint = () => {
      setIsBreakpoint(window.innerWidth < breakpointWidth)
    }

    checkBreakpoint()

    window.addEventListener('resize', () => {
      checkBreakpoint()
    })

    return () => window.removeEventListener('resize', checkBreakpoint)
  }, [breakpointWidth])

  return isBreakpoint
}

export function useIsMobile() {
  return useBreakpoint(BREAKPOINTS.MOBILE)
}

export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1280,
} as const
