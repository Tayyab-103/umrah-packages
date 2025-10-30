"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function PromotionDialog() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Check if user has seen the promotion before
    const hasSeenPromotion = localStorage.getItem("umrah_promotion_seen")

    if (!hasSeenPromotion) {
      // Show promotion after 1 second delay for better UX
      const timer = setTimeout(() => {
        setIsOpen(true)
        localStorage.setItem("umrah_promotion_seen", "true")
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleWhatsApp = () => {
    const phoneNumber = "1234567890"
    const message = "Assalamu Alaikum! I am interested in your special promotion. Please provide more details."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X size={24} className="text-gray-600" />
        </button>

        {/* Promotion Content */}
        <div className="bg-gradient-to-r from-primary to-secondary p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">Special Offer!</h2>
          <p className="text-lg opacity-90">Limited Time Promotion</p>
        </div>

        <div className="p-8 text-center">
          <div className="mb-6">
            <p className="text-gray-600 mb-4">
              Get <span className="text-2xl font-bold text-primary">20% OFF</span> on all Umrah packages
            </p>
            <p className="text-sm text-gray-500 mb-4">Valid for bookings made in the next 7 days</p>
          </div>

          <div className="bg-accent/10 border-2 border-accent rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-accent mb-2">Use Promo Code:</p>
            <p className="text-2xl font-bold text-primary">UMRAH20</p>
          </div>

          <div className="space-y-3">
            <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white">
              Claim Offer on WhatsApp
            </Button>
            <Button onClick={handleClose} variant="outline" className="w-full bg-transparent">
              Maybe Later
            </Button>
          </div>

          <p className="text-xs text-gray-400 mt-4">Don't miss out on this exclusive offer!</p>
        </div>
      </div>
    </div>
  )
}
