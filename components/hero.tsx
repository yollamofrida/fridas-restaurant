"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Hero Shot_042125_001.jpg"
          alt="Fresh guacamole in traditional molcajete"
          fill
          priority
          className={`object-cover brightness-40 transition-opacity duration-1000 ease-in-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setIsLoaded(true)}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-shadow-lg">
          Discover the Taste of
          <br />
          Authentic Mexican Flavors
          <br />
          at Fridas
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button
            asChild
            size="lg"
            className="bg-[#06B6D4] hover:bg-[#0596B0] border-2 border-[#06B6D4] text-white px-8 py-6 text-lg font-bold shadow-lg"
          >
            <Link href="/menu">Our Menu</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-black/80 text-white border-2 border-white hover:bg-black/90 px-8 py-6 text-lg font-bold shadow-lg"
          >
            <Link href="https://www.yelp.com/reservations/fridas-mexican-cuisine-and-bar-thackerville?social_id=KvZ3SeqA9YqrqrcKudUdtw&_yp_external=1">Reserve a Table!</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
