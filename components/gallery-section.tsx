"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const galleryImages = [
    {
      src: "/kaaba-makkah.jpg",
      alt: "Kaaba in Makkah",
      title: "The Holy Kaaba",
    },
    {
      src: "/kaaba-makkah-night-view.jpg",
      alt: "Kaaba night view",
      title: "Kaaba at Night",
    },
    {
      src: "/luxury-hotel-makkah.png",
      alt: "Luxury hotel in Makkah",
      title: "Premium Accommodation",
    },
    {
      src: "/hotel-madinah.jpg",
      alt: "Hotel in Madinah",
      title: "Madinah Hotel",
    },
    {
      src: "/masjid-nabawi-madinah.jpg",
      alt: "Masjid Nabawi",
      title: "Masjid Nabawi",
    },
    {
      src: "/umrah-pilgrims-tawaf.jpg",
      alt: "Pilgrims performing Tawaf",
      title: "Tawaf Experience",
    },
    {
      src: "/mount-arafat-hajj.jpg",
      alt: "Mount Arafat",
      title: "Sacred Sites",
    },
    {
      src: "/group-umrah-pilgrims.jpg",
      alt: "Group of pilgrims",
      title: "Community Journey",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-balance">Gallery</h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Glimpses of sacred moments and beautiful experiences from our Umrah journeys
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg cursor-pointer group h-64"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                <div className="w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold">{image.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <img src={selectedImage || "/placeholder.svg"} alt="Gallery" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      )}
    </section>
  )
}
