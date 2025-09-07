"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Facebook, Instagram, MapPin, Menu } from "lucide-react"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])


  const handleCall = () => {
    console.log("Calling...");
    window.location.href = "tel:+19403413038";
  };


  return (
      <header
          className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 bg-black ${
              isScrolled ? "shadow-md py-2" : "py-4"
          }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Social Links */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
                href="https://www.facebook.com/people/Fridas-Mexican-Cuisine-Bar/61573033074144/?mibextid=wwXIfr&rdid=9ITK1XQOMCEK584u&share_url=https://www.facebook.com/share/1BbeEpdWHg/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#06B6D4] hover:bg-[#0596B0] text-white p-2 rounded-sm transition-colors"
            >
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link
                href="https://www.instagram.com/fridascuisinebar"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#06B6D4] text-white p-2 rounded-sm hover:bg-[#0596B0] transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="/contact" className="bg-[#06B6D4] hover:bg-[#0596B0] text-white p-2 rounded-sm transition-colors">
              <MapPin className="h-5 w-5" />
              <span className="sr-only">Location</span>
            </Link>
          </div>

          {/* Logo */}
          <Link href="/" className="relative h-32 w-64 md:h-40 md:w-[28rem]">
            <div className="relative h-full w-full">
              <Image
                  src="/Fridas_Colored-1-removebg-preview.png"
                  alt="Fridas Mexican Restaurant Logo"
                  fill
                  className="object-contain"
                  priority
              />
            </div>
          </Link>

          {/* Desktop Navs */}
          <div className="hidden md:flex items-center gap-4">
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/" className="text-white hover:text-[#06B6D4] font-medium">Home</Link>
              <Link href="/menu" className="text-white hover:text-[#06B6D4] font-medium">Menu</Link>
              <Link href="/contact" className="text-white hover:text-[#06B6D4] font-medium">Contact</Link>
              <Link href="/events" className="text-white hover:text-[#06B6D4] font-medium">Events</Link>
            </nav>
            <div className="py-4">
              <Button
                  onClick={handleCall}
                  className="w-full bg-[#06B6D4] hover:bg-[#0596B0]"
              >
                Call to Order Today!
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon" className="border-gray-700">
                <Menu className="h-6 w-6 text-white" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-gray-900 text-white border-gray-800">
              <div className="flex flex-col h-full">
                <div className="flex justify-center mb-6 mt-4">
                  <div className="relative h-32 w-64">
                    <Image
                        src="/Fridas_Colored-1-removebg-preview.png"
                        alt="Fridas Mexican Restaurant and bar Logo"
                        fill
                        className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <nav className="flex flex-col gap-4 mt-8">
                    <Link href="/" className="text-xl font-medium py-2 hover:text-[#06B6D4]">Home </Link>
                    <Link href="/menu" className="text-xl font-medium py-2 hover:text-[#06B6D4]">Menu</Link>
                    <Link href="/contact" className="text-xl font-medium py-2 hover:text-[#06B6D4]">Contact</Link>
                    <Link href="/events" className="text-xl font-medium py-2 hover:text-[#06B6D4]">Events</Link>
                  </nav>
                </div>
                <div className="py-4">
                  <Button
                      onClick={handleCall}
                      className="w-full bg-[#06B6D4] hover:bg-[#0596B0]"
                  >
                    Call to Order Today!
                  </Button>
                </div>


              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
  )
}
