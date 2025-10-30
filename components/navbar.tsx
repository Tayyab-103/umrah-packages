"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "Visa", href: "#visa" },
    { label: "Flights", href: "#flights" },
    { label: "Hotels", href: "#hotels" },
    { label: "Transfers", href: "#transfers" },
    { label: "Tourism", href: "#tourism" },
    { label: "Packages", href: "#packages" },
  ]

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890" // Replace with your WhatsApp number
    const message = "Assalamu Alaikum! I am interested in your Umrah packages. Please provide more information."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-blue-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
              🕌 Umrah
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop WhatsApp Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={handleWhatsApp}
              className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 transition-colors"
            >
              <MessageCircle size={18} />
              WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button onClick={handleWhatsApp} size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <MessageCircle size={18} />
            </Button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600 transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-blue-100">
            <div className="flex flex-col gap-2 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
