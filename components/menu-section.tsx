"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function MenuSection() {
  const headingAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
    animationClass: "animate-in fade-in",
  })

  const cardsAnimation = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
    animationClass: "animate-in slide-up",
  })

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12" ref={headingAnimation.ref}>
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-white ${headingAnimation.animationClass}`}>
            Our Specialties
          </h2>
          <p
            className={`text-lg text-gray-300 max-w-2xl mx-auto ${headingAnimation.animationClass}`}
            style={{ animationDelay: "0.2s" }}
          >
            Discover our chef's selection of signature dishes, prepared with the finest ingredients and authentic
            Mexican recipes.
          </p>
        </div>

        <div
          ref={cardsAnimation.ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${cardsAnimation.animationClass}`}
        >
          {featuredItems.map((item, index) => (
            <Card
              key={item.id}
              className="bg-gray-900 border-gray-800 overflow-hidden"
              style={{ animationDelay: `${0.1 + index * 0.2}s` }}
            >
              <div className="relative h-64 w-full">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>{item.name}</span>
                  <span className="text-[#06B6D4]">${item.price.toFixed(2)}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{item.description}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-[#06B6D4] hover:bg-[#0596B0]">Order Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className={`bg-[#06B6D4] hover:bg-[#0596B0] ${cardsAnimation.animationClass}`}
            style={{ animationDelay: "0.8s" }}
          >
            <Link href="/menu">View Full Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

const featuredItems = [
  {
    id: 1,
    name: "Birriaquiles",
    description:
      "Crispy tortilla chips smothered in red chile\n" +
        "salsa, topped with tender birria, sour cream, onion, queso.",
    price: 14.00,
    image: "/menuPics/birriaquiles.png",
  },
  {
    id: 2,
    name: "Birria Ramen",
    description: "Tender birria beef served over ramen noodles soaked in birria broth, topped with fresh cilantro,\n" +
        "\n" +
        "chopped onions, and a squeeze of lime.",
    price: 15.00,
    image: "/menuPics/birriaramen.png",
  },
  {
    id: 3,
    name: "Tequila Lime Chicken Bowl",
    description: "Grilled chicken fajita strips tossed with colorful bell peppers, served with\n" +
        "white rice, black beans, roasted corn, zucchini and squash.",
    price: 12.00,
    image: "/menuPics/limechickenbowl.png?height=400&width=600",
  },
]