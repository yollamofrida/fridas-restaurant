"use client"

import { useEffect, useRef, useState } from "react"

type AnimationOptions = {
  threshold?: number
  rootMargin?: string
  animationClass?: string
}

export function useScrollAnimation<T extends HTMLElement>({
  threshold = 0.1,
  rootMargin = "0px",
  animationClass = "animate-in",
}: AnimationOptions = {}) {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true)
        }
      },
      {
        threshold,
        rootMargin,
      },
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [threshold, rootMargin, isInView])

  return { ref, isInView, animationClass: isInView ? animationClass : "" }
}
