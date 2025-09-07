"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Clock, Mail } from "lucide-react"

export default function ContactPage() {
  const calendlyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
      <div className="container mx-auto py-16 px-4 text-white">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">Contact Us</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription className="text-gray-400">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                  className="space-y-4"
                  action="https://formsubmit.co/fridasmexicanwinstarmall@gmail.com"
                  method="POST"
              >
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        className="bg-gray-800 border-gray-700 text-white"
                        required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Your email"
                        className="bg-gray-800 border-gray-700 text-white"
                        required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                      id="phone"
                      name="phone"
                      placeholder="Your phone number"
                      className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                      id="message"
                      name="message"
                      placeholder="Your message"
                      rows={5}
                      className="bg-gray-800 border-gray-700 text-white"
                      required
                  />
                </div>

                <Button type="submit" className="bg-[#06B6D4] hover:bg-[#0596B0] w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Restaurant Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#06B6D4] mt-0.5" />
                  <div>
                    <h3 className="font-medium">Address</h3>
                    <p className="text-gray-400">11530 Ridge Rd, Thackerville, OK 73459</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#06B6D4] mt-0.5" />
                  <div>
                    <h3 className="font-medium">Phone</h3>
                    <p className="text-gray-400">(940) 341-3038</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#06B6D4] mt-0.5" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-gray-400">ok@fridasmexicancuisineandbar.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
  <Clock className="h-5 w-5 text-[#06B6D4] mt-0.5" />
  <div>
    <h3 className="font-medium text-white">Hours</h3>
    <div className="text-gray-400 text-sm leading-relaxed">
      <p>Sunday: 10:00 AM – 8:00 PM</p>
      <p>Monday – Thursday: 10:00 AM – 9:00 PM</p>
      <p>Friday – Saturday: 10:00 AM – 11:00 PM</p>
    </div>
  </div>
</div>

              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800" id="reservations">
              <CardHeader>
                <CardTitle>Reservations</CardTitle>
                <CardDescription className="text-gray-400">
                  Book your table online or call us directly
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                    href="https://www.yelp.com/reservations/fridas-mexican-cuisine-and-bar-thackerville?social_id=KvZ3SeqA9YqrqrcKudUdtw&_yp_external=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 mt-4 text-center text-white bg-[#06B6D4] hover:bg-[#0596B0] rounded-lg transition-colors duration-300"
                >
                  Reserve on Yelp
                </a>
              </CardContent>
            </Card>

          </div>
        </div>

        <Card className="bg-gray-900 border-gray-800 mt-8">
          <CardHeader>
            <CardTitle>Find Us on the Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video relative rounded-md overflow-hidden">
              <iframe
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBnULJM8ZMMl25lOoBinHTSLFGSjhdE0Dg&q=11530+Ridge+Rd,+Thackerville,+OK+73459"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
              ></iframe>
            </div>
          </CardContent>
        </Card>
      </div>
  )
}
