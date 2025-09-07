"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const upcomingEvents = [
  {
    title: "Opening Soon! Nana's Bakery and Coffee",
    description: "Right next door to our main Oklahoma restaurant, we're opening Nana's Bakery and Coffee! Stay tuned for delicious pastries and fresh coffee.",
    date: "Opening Soon",
    image: "/Updated Logo.png",
    alt: "Nana's Bakery & Coffee logo",
    button: {
      label: "Stay Tuned!",
      href: "https://www.facebook.com/people/Fridas-Mexican-Cuisine-Bar/61573033074144/"
    }
  },
  {
    title: "Upcoming! Texas Location",
    description: "We're opening a new location in Texas!<br /><br /><strong>Dallas:</strong> 460 N Lamar St, Ste 400, Dallas, TX 75202",
    date: "Opening Soon",
    image: "/Fridas_Colored-1-removebg-preview.png",
    alt: "Fridas Logo Texas Locations",
    button: {
      label: "Stay Tuned!",
      href: "https://www.facebook.com/people/Fridas-Mexican-Cuisine-Bar/61573033074144/"
    },
    mapButtons: [
      {
        label: "View Dallas on Map",
        href: "https://maps.google.com/?q=460+N+Lamar+St,+Ste+400,+Dallas,+TX+75202"
      }
    ],
  },
]

const pastEvents = [
  {
    title: "Mariachi Night!",
    description: "Join us for a festive evening with a live Mariachi Band!",
    date: "This Friday at 5PM",
    image: "/eventPics/event1.png",
    alt: "Mariachi Night Flyer",
    button: {
      label: "Watch Video",
      href: "https://www.facebook.com/reel/30552861927645666"
    }
  },
]

export default function EventsPage() {
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-[#1a1a1a] flex flex-col items-center py-16 px-4">
      {/* Upcoming Events Section */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center text-white tracking-tight drop-shadow-lg animate-fade-in">Upcoming Events</h1>
      <div className="w-full max-w-5xl flex flex-wrap justify-center gap-10 mb-20">
        {upcomingEvents.map((event, idx) => (
          <div key={idx} className="rounded-2xl shadow-2xl border-4 border-[#06B6D4]/60 animate-fade-in bg-gray-950/90 relative overflow-hidden flex flex-col items-center p-0 max-w-md w-full">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#06B6D4]/20 rounded-full blur-3xl animate-pulse z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#06B6D4]/20 rounded-full blur-3xl animate-pulse z-0" />
            <div className="relative z-10 w-full flex flex-col items-center p-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center text-[#06B6D4] drop-shadow-lg tracking-tight">{event.title}</h2>
              {event.description && (
                <p className="text-lg text-gray-200 mb-6 text-center font-medium" dangerouslySetInnerHTML={{ __html: event.description }} />
              )}
              {event.mapButtons && (
                <div className="flex flex-wrap gap-4 justify-center mb-4">
                  {event.mapButtons.map((btn, i) => (
                    <Link
                      key={i}
                      href={btn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-6 py-3 text-base font-semibold text-white bg-[#06B6D4] hover:bg-[#0596B0] rounded-lg transition-colors duration-300 shadow-md"
                    >
                      {btn.label}
                    </Link>
                  ))}
                </div>
              )}
              <div className="w-full flex justify-center mb-8">
                <button
                  className="rounded-xl overflow-hidden border-2 border-[#06B6D4]/40 shadow-lg bg-black/80 p-2 animate-fade-in-up focus:outline-none"
                  onClick={() => setLightbox({ src: event.image, alt: event.alt })}
                  aria-label="View flyer larger"
                  type="button"
                >
                  <Image
                    src={event.image}
                    alt={event.alt}
                    width={400}
                    height={400}
                    className="rounded-lg object-contain transition-transform duration-200 hover:scale-105"
                    priority={idx === 0}
                  />
                </button>
              </div>
              <Link
                href={event.button.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 text-xl font-bold text-white bg-[#06B6D4] hover:bg-[#0596B0] rounded-lg transition-colors duration-300 shadow-lg tracking-wide animate-bounce-slow"
              >
                {event.button.label}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Past Events Section */}
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center text-white tracking-tight drop-shadow-lg animate-fade-in">View Our Past Events</h2>
      <div className="w-full max-w-5xl flex flex-wrap justify-center gap-10">
        {pastEvents.map((event, idx) => (
          <div key={idx} className="rounded-2xl shadow-2xl border-4 border-gray-600/60 animate-fade-in bg-gray-950/90 relative overflow-hidden flex flex-col items-center p-0 max-w-md w-full">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gray-600/20 rounded-full blur-3xl animate-pulse z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gray-600/20 rounded-full blur-3xl animate-pulse z-0" />
            <div className="relative z-10 w-full flex flex-col items-center p-8">
              <h3 className="text-3xl md:text-4xl font-bold mb-2 text-center text-gray-300 drop-shadow-lg tracking-tight">{event.title}</h3>
              {event.description && (
                <p className="text-lg text-gray-200 mb-6 text-center font-medium" dangerouslySetInnerHTML={{ __html: event.description }} />
              )}
              <div className="w-full flex justify-center mb-8">
                <button
                  className="rounded-xl overflow-hidden border-2 border-gray-600/40 shadow-lg bg-black/80 p-2 animate-fade-in-up focus:outline-none"
                  onClick={() => setLightbox({ src: event.image, alt: event.alt })}
                  aria-label="View flyer larger"
                  type="button"
                >
                  <Image
                    src={event.image}
                    alt={event.alt}
                    width={400}
                    height={400}
                    className="rounded-lg object-contain transition-transform duration-200 hover:scale-105"
                    priority={idx === 0}
                  />
                </button>
              </div>
              <Link
                href={event.button.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 text-xl font-bold text-white bg-gray-600 hover:bg-gray-700 rounded-lg transition-colors duration-300 shadow-lg tracking-wide"
              >
                {event.button.label}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-3xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <button
              className="absolute top-2 right-2 text-white bg-black/60 rounded-full p-2 hover:bg-[#06B6D4] transition-colors z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close flyer preview"
              type="button"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={900}
              height={900}
              className="rounded-xl object-contain max-h-[80vh] w-auto h-auto border-4 border-[#06B6D4]/80 shadow-2xl bg-black"
              priority
            />
          </div>
        </div>
      )}
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1.2s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.2s infinite;
        }
      `}</style>
    </div>
  )
} 