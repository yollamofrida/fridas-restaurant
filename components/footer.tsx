"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram } from "lucide-react"
import { TikTokIcon } from "./tiktok-icon"
import DoorDashLogo from "/public/doordash-1.svg"
export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-64 w-[32rem]"> {/* Increased from h-48 w-96 */}
                <Image
                  src="/Fridas_Colored-1-removebg-preview.png"
                  alt="Fridas Mexican Restaurant Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-400">Experience the authentic taste of Mexico at Fridas Mexican Restaurant.</p>
            <div className="flex space-x-4">
              <Link
                href="https://www.facebook.com/people/Fridas-Mexican-Cuisine-Bar/61573033074144/?_rdr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://www.instagram.com/fridascuisinebar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://www.tiktok.com/@fridascuisinebar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <TikTokIcon className="h-5 w-5" />
                <span className="sr-only">TikTok</span>
              </Link>
            </div>

            {/* DoorDash Section */}
            <div className="pt-6">
              <h4 className="text-sm font-semibold mb-2 text-white">Order for Delivery</h4>
              <Link
                href="https://order.online/store/frida's-mexican-cuisine-&-bar-thackerville-33599089/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Image
                  src={DoorDashLogo}
                  alt="Order on DoorDash"
                  className="h-10 w-auto object-contain"
                />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-400 hover:text-white transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-400 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">11530 Ridge Rd, Thackerville, OK 73459</li>
              <li className="text-gray-400">(940) 341-3038</li>
              <li className="text-gray-400">ok@fridasmexicancuisineandbar.com</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Sunday: 10am - 8pm</li>
              <li>Monday: 10am - 9pm</li>
              <li>Tuesday: 10am - 9pm</li>
              <li>Wednesday: 10am - 9pm</li>
              <li>Thursday: 10am - 9pm</li>
              <li>Friday: 10am - 11pm</li>
              <li>Saturday: 10am - 11pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Fridas Mexican Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
