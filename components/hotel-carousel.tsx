"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Hotel {
  id: string
  name: string
  location: string
  price: string
  rating: number
  image: string
  amenities: string[]
  distance: string
}

interface HotelCarouselProps {
  title: string
  subtitle: string
  hotels: Hotel[]
  onBook: () => void
}

export function HotelCarousel({ title, subtitle, hotels, onBook }: HotelCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? hotels.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === hotels.length - 1 ? 0 : prevIndex + 1))
  }

  const visibleHotels = [
    hotels[currentIndex],
    hotels[(currentIndex + 1) % hotels.length],
    hotels[(currentIndex + 2) % hotels.length],
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-4 text-balance">{title}</h2>
          <p className="text-lg text-gray-600 text-balance">{subtitle}</p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition-colors"
            aria-label="Previous hotels"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition-colors"
            aria-label="Next hotels"
          >
            <ChevronRight size={24} />
          </button>

          {/* Hotels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
            {visibleHotels.map((hotel, index) => (
              <Card
                key={hotel.id}
                className="overflow-hidden hover:shadow-xl transition-all border-blue-100 hover:border-blue-300"
              >
                <img src={hotel.image || "/placeholder.svg"} alt={hotel.name} className="w-full h-48 object-cover" />
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <CardTitle className="text-xl text-blue-900">{hotel.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <MapPin size={14} />
                        {hotel.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(Math.floor(hotel.rating))].map((_, i) => (
                        <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
                      ))}
                      <span className="text-sm font-semibold text-gray-700 ml-1">{hotel.rating}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 mb-2">Distance from Haram: {hotel.distance}</div>
                  <p className="text-2xl font-bold text-blue-600">{hotel.price}</p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Amenities:</p>
                    <ul className="space-y-1">
                      {hotel.amenities.map((amenity, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button onClick={onBook} className="w-full bg-blue-600 hover:bg-blue-700 transition-colors">
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {hotels.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-blue-600 w-8" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to hotel ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
