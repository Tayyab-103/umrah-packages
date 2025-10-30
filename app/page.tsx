"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, MapPin, Hotel, Plane, Users, Star } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { PromotionDialog } from "@/components/promotion-dialog"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { GallerySection } from "@/components/gallery-section"
import { HotelCarousel } from "@/components/hotel-carousel"
import { FlightRouteAnimation } from "@/components/flight-route-animation"

export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)

  const packages = [
    {
      id: "gold",
      name: "Gold Package",
      duration: "7 Days / 6 Nights",
      price: "$1,299",
      description: "Premium Umrah experience with 5-star accommodation",
      features: ["5-Star Hotel", "Guided Zayarat", "Meals Included", "Airport Transfer"],
      image: "/luxury-hotel-makkah.png",
    },
    {
      id: "silver",
      name: "Silver Package",
      duration: "5 Days / 4 Nights",
      price: "$899",
      description: "Comfortable Umrah journey with quality services",
      features: ["4-Star Hotel", "Zayarat Tours", "Breakfast Included", "Transport"],
      image: "/hotel-madinah.jpg",
    },
    {
      id: "bronze",
      name: "Bronze Package",
      duration: "4 Days / 3 Nights",
      price: "$599",
      description: "Budget-friendly Umrah package with essential services",
      features: ["3-Star Hotel", "Basic Zayarat", "Breakfast", "Local Transport"],
      image: "/kaaba-makkah.jpg",
    },
  ]

  const services = [
    {
      icon: Hotel,
      title: "Premium Hotels",
      description: "Handpicked 3-5 star hotels near Haram with excellent amenities",
    },
    {
      icon: MapPin,
      title: "Guided Zayarat",
      description: "Expert-guided tours to all sacred Islamic sites and historical locations",
    },
    {
      icon: Plane,
      title: "Flight & Transport",
      description: "Hassle-free flight bookings and airport-to-hotel transportation",
    },
    {
      icon: Users,
      title: "Group Tours",
      description: "Join guided group tours or customize your private Umrah experience",
    },
  ]

  const makkahHotels = [
    {
      id: "makkah-1",
      name: "Al-Marwa Raqi Hotel",
      location: "Makkah",
      price: "$120/night",
      rating: 4.8,
      image: "/makkah-hotel-1.jpg",
      amenities: ["Free WiFi", "Air Conditioning", "Prayer Room", "24/7 Room Service"],
      distance: "200m",
    },
    {
      id: "makkah-2",
      name: "Hilton Makkah Convention",
      location: "Makkah",
      price: "$150/night",
      rating: 4.9,
      image: "/makkah-hotel-2.jpg",
      amenities: ["Spa", "Restaurant", "Gym", "Concierge Service"],
      distance: "300m",
    },
    {
      id: "makkah-3",
      name: "Swissôtel Al Makkah",
      location: "Makkah",
      price: "$180/night",
      rating: 5.0,
      image: "/makkah-hotel-3.jpg",
      amenities: ["Luxury Spa", "Fine Dining", "Pool", "Executive Lounge"],
      distance: "250m",
    },
    {
      id: "makkah-4",
      name: "Jabal Omar Marriott",
      location: "Makkah",
      price: "$160/night",
      rating: 4.7,
      image: "/makkah-hotel-4.jpg",
      amenities: ["Rooftop Terrace", "Multiple Restaurants", "Business Center", "Parking"],
      distance: "350m",
    },
  ]

  const madinahHotels = [
    {
      id: "madinah-1",
      name: "Al-Eairy Suites Madinah",
      location: "Madinah",
      price: "$100/night",
      rating: 4.6,
      image: "/madinah-hotel-1.jpg",
      amenities: ["Kitchen Facilities", "WiFi", "Laundry", "Prayer Room"],
      distance: "150m",
    },
    {
      id: "madinah-2",
      name: "Dar Al Taqwa Hotel",
      location: "Madinah",
      price: "$130/night",
      rating: 4.8,
      image: "/madinah-hotel-2.jpg",
      amenities: ["Restaurant", "Gym", "Spa", "Room Service"],
      distance: "200m",
    },
    {
      id: "madinah-3",
      name: "Pullman Zamzam Madinah",
      location: "Madinah",
      price: "$140/night",
      rating: 4.9,
      image: "/madinah-hotel-3.jpg",
      amenities: ["Rooftop Pool", "Fine Dining", "Spa", "Concierge"],
      distance: "180m",
    },
    {
      id: "madinah-4",
      name: "Anwar Al Madinah Movenpick",
      location: "Madinah",
      price: "$155/night",
      rating: 4.7,
      image: "/madinah-hotel-4.jpg",
      amenities: ["Luxury Amenities", "Multiple Restaurants", "Spa", "Business Center"],
      distance: "220m",
    },
  ]

  const handleWhatsApp = () => {
    const phoneNumber = "03027249657" // Replace with your WhatsApp number
    const message = "Assalamu Alaikum! I am interested in your Umrah packages. Please provide more information."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PromotionDialog />

      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-600 to-blue-800 overflow-hidden">
        <img
          src="/kaaba-makkah-night-view.jpg"
          alt="Kaaba"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4 text-balance">Your Sacred Journey Awaits</h1>
          <p className="text-xl mb-8 text-balance">
            Experience the spiritual fulfillment of Umrah with our premium packages
          </p>
          <Button
            size="lg"
            className="bg-amber-500 text-white hover:bg-amber-600 transition-colors"
            onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore Packages
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-900 text-balance">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-blue-100 hover:border-blue-300">
                  <CardHeader>
                    <Icon className="w-12 h-12 text-blue-600 mb-4" />
                    <CardTitle className="text-lg text-blue-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-blue-900 text-balance">Our Umrah Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`overflow-hidden hover:shadow-xl transition-all cursor-pointer border-blue-100 ${
                  selectedPackage === pkg.id ? "ring-2 ring-blue-600" : ""
                }`}
                onClick={() => setSelectedPackage(pkg.id)}
              >
                <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-48 object-cover" />
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <CardTitle className="text-2xl text-blue-900">{pkg.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin size={16} />
                        {pkg.duration}
                      </CardDescription>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(3)].map((_, i) => (
                        <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-blue-600">{pkg.price}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button onClick={handleWhatsApp} className="w-full bg-blue-600 hover:bg-blue-700 transition-colors">
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FlightRouteAnimation />

      <HotelCarousel
        title="Makkah Hotels"
        subtitle="Premium accommodations near the Holy Haram with world-class amenities"
        hotels={makkahHotels}
        onBook={handleWhatsApp}
      />

      <HotelCarousel
        title="Madinah Hotels"
        subtitle="Comfortable stays near the Prophet's Mosque with excellent services"
        hotels={madinahHotels}
        onBook={handleWhatsApp}
      />

      <section id="hotels" className="py-16 px-4 bg-white">
        <GallerySection />
      </section>

      <section id="tourism">
        <TestimonialsSection />
      </section>

      <section id="transfers">
        <FAQSection />
      </section>

      <section id="visa" className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-balance">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-4">15+</div>
              <p className="text-lg">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-4">10K+</div>
              <p className="text-lg">Happy Pilgrims</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-4">24/7</div>
              <p className="text-lg">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-balance">Ready to Begin Your Spiritual Journey?</h2>
          <p className="text-lg mb-8 text-balance">
            Contact us today via WhatsApp for personalized assistance and special offers
          </p>
          <Button
            size="lg"
            onClick={handleWhatsApp}
            className="bg-amber-500 text-white hover:bg-amber-600 flex items-center gap-2 mx-auto transition-colors"
          >
            <MessageCircle size={24} />
            Chat on WhatsApp
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🕌 Umrah Packages</h3>
              <p className="text-gray-300">Your trusted partner for spiritual journeys</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#packages" className="hover:text-blue-400 transition-colors">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400 transition-colors">
                    About Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Email: info@umrahpackages.com</li>
                <li>Phone: +1 (234) 567-8900</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Facebook
                </a>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  Twitter
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
            <p>&copy; 2025 Umrah Packages. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all z-40"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle size={28} />
      </button>
    </div>
  )
}
