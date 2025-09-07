"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Clock } from "lucide-react"

export default function ContactSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Visit Us Today</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We'd love to serve you at our restaurant. Make a reservation or simply drop by during our opening hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#06B6D4]" />
                <span>Our Location</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-4">11530 Ridge Rd, Thackerville, OK 73459</p>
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

          <Card className="bg-gray-900 border-gray-800">
  <CardHeader className="pb-2">
    <CardTitle className="flex items-center gap-2">
      <Clock className="h-5 w-5 text-[#06B6D4]" />
      <span>Opening Hours</span>
    </CardTitle>
  </CardHeader>
  <CardContent>
    <div className="space-y-2 text-gray-200">
      <div className="flex justify-between">
        <span className="font-medium">Sunday</span>
        <span>10:00 AM – 8:00 PM</span>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Monday – Thursday</span>
        <span>10:00 AM – 9:00 PM</span>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Friday – Saturday</span>
        <span>10:00 AM – 11:00 PM</span>
      </div>
    </div>
    <div className="mt-6 pt-6 border-t border-gray-800">
      <p className="text-gray-300 mb-0">
        We're open on all holidays, including Cinco de Mayo celebrations!
      </p>
    </div>
  </CardContent>
</Card>


          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-[#06B6D4]" />
                <span>Reservations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-4">For reservations and inquiries, please call us or book online.</p>
              <p className="text-xl font-bold mb-6">(940) 341-3038</p>
              <Button asChild className="w-full bg-[#06B6D4] hover:bg-[#0596B0]">
                <Link href="/contact#reservations">Reserve a Table</Link>
              </Button>
              <div className="mt-6 pt-6 border-t border-gray-800">
                <p className="text-gray-300">
                  For large groups or special events, please contact us directly for custom arrangements.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
