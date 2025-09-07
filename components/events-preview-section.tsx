"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const previewEvents = [
  {
    title: "Opening Soon! Nana's Bakery and Coffee",
    description: "Right next door to our main Oklahoma restaurant, we're opening Nana's Bakery and Coffee! Stay tuned for delicious pastries and fresh coffee.",
    date: "Opening Soon",
    image: "/nanas-bakery-logo.png",
    alt: "Nana's Bakery & Coffee logo",
  },
  {
    title: "Upcoming! Texas Location",
    description: "We're opening a new location in Texas!<br /><br /><strong>Dallas:</strong> 460 N Lamar St, Ste 400, Dallas, TX 75202",
    date: "Opening Soon",
    image: "/Fridas_Colored-1-removebg-preview.png",
    alt: "Fridas Logo Texas Locations",
    mapButtons: [
      {
        label: "View Dallas on Map",
        href: "https://maps.google.com/?q=460+N+Lamar+St,+Ste+400,+Dallas,+TX+75202"
      }
    ],
  },
]

export default function EventsPreviewSection() {
  const headingAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
    animationClass: "animate-in fade-in",
  })
  const cardsAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    animationClass: "animate-in slide-up",
  })

  return (
    <section className="py-20 bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12" ref={headingAnimation.ref}>
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-white ${headingAnimation.animationClass}`}>
            Upcoming Events
          </h2>
          <p
            className={`text-lg text-gray-300 max-w-2xl mx-auto ${headingAnimation.animationClass}`}
            style={{ animationDelay: "0.2s" }}
          >
            Get a sneak peek at our upcoming events! Join us for fun nights, live music, and more.
          </p>
        </div>
        <div
          ref={cardsAnimation.ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 justify-center ${cardsAnimation.animationClass}`}
        >
          {previewEvents.map((event, idx) => (
            <div
              key={idx}
              className="rounded-2xl shadow-xl border-2 border-[#06B6D4]/40 bg-black/80 overflow-hidden flex flex-col items-center p-6"
              style={{ animationDelay: `${0.1 + idx * 0.2}s` }}
            >
              <div className="w-full flex justify-center mb-4">
                <Image
                  src={event.image}
                  alt={event.alt}
                  width={300}
                  height={200}
                  className="rounded-lg object-contain shadow-lg"
                />
              </div>
              <h3 className="text-2xl font-bold text-[#06B6D4] mb-2 text-center">{event.title}</h3>
              {event.description && (
                <p className="text-gray-200 text-center mb-2" dangerouslySetInnerHTML={{ __html: event.description }} />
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
              <span className="text-[#06B6D4] font-semibold text-lg block mb-4">{event.date}</span>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className={`bg-[#06B6D4] hover:bg-[#0596B0] ${cardsAnimation.animationClass}`}
            style={{ animationDelay: "0.8s" }}
          >
            <Link href="/events">See All Events</Link>
          </Button>
        </div>
      </div>
    </section>
  )
} 