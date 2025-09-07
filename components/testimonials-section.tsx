"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Star } from "lucide-react"

export default function TestimonialsSection() {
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
            What Our Customers Say
          </h2>
          <p
            className={`text-lg text-gray-300 max-w-2xl mx-auto ${headingAnimation.animationClass}`}
            style={{ animationDelay: "0.2s" }}
          >
            Don't just take our word for it. Here's what our valued customers have to say about their dining experience
            at Fridas Mexican Restaurant.
          </p>
        </div>

        <div
          ref={cardsAnimation.ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${cardsAnimation.animationClass}`}
        >
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-gray-900 border-gray-800"
              style={{ animationDelay: `${0.1 + index * 0.2}s` }}
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-700"
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-white">
                        {testimonial.name}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[#06B6D4]">
                    <Star fill="currentColor" className="h-5 w-5" />
                    <Star fill="currentColor" className="h-5 w-5" />
                    <Star fill="currentColor" className="h-5 w-5" />
                    <Star fill="currentColor" className="h-5 w-5" />
                    <Star fill="currentColor" className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    name: "Tori Renshaw",
    location: "Local Customer",
    text: "Awesome and quant gem in OK.  Great food, good prices, amazing atmosphere and top notch service.  Highly recommend if you find yourself in the area.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Gretchen Mack",
    location: "Local Guide",
    text: "I give it 10 out of 10. The only place I've tasted authentic Mexican food like this was in Mexico.",
    avatar: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Erin McNulty",
    location: "Local Guide",
    text: "These were the best birria tacos I have had in a very long time. They are stuffed with meat and cheese! They were so filling and delicious. Plus the chips and salsa were fire!! 🔥 this has got to be the best place to eat around here now! Plus the vibe is SO CUTE with full bar!",
    avatar: "/placeholder.svg?height=100&width=100",
  },
]
