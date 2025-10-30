"use client"

import { useEffect, useRef } from "react"

export function FlightRouteAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    let animationProgress = 0
    let animationId: number

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = "#f0f9ff"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw map background
      ctx.fillStyle = "#e0f2fe"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Lahore coordinates (left side)
      const lahoreX = canvas.width * 0.2
      const lahoreY = canvas.height * 0.5

      // Jeddah coordinates (right side)
      const jeddahX = canvas.width * 0.8
      const jeddahY = canvas.height * 0.4

      // Draw cities
      // Lahore
      ctx.fillStyle = "#1e40af"
      ctx.beginPath()
      ctx.arc(lahoreX, lahoreY, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = "#1e3a8a"
      ctx.font = "bold 16px Arial"
      ctx.textAlign = "center"
      ctx.fillText("Lahore", lahoreX, lahoreY + 35)

      // Jeddah
      ctx.fillStyle = "#1e40af"
      ctx.beginPath()
      ctx.arc(jeddahX, jeddahY, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = "#1e3a8a"
      ctx.fillText("Jeddah", jeddahX, jeddahY + 35)

      // Draw flight path
      ctx.strokeStyle = "#3b82f6"
      ctx.lineWidth = 3
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(lahoreX, lahoreY)
      ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.2, jeddahX, jeddahY)
      ctx.stroke()
      ctx.setLineDash([])

      // Draw animated plane
      const planeProgress = (animationProgress % 100) / 100
      const planeX = lahoreX + (jeddahX - lahoreX) * planeProgress
      const planeY = lahoreY + (jeddahY - lahoreY) * planeProgress - Math.sin(planeProgress * Math.PI) * 60

      // Plane icon
      ctx.save()
      ctx.translate(planeX, planeY)
      ctx.rotate(((Math.atan2(jeddahY - lahoreY, jeddahX - lahoreX) * 180) / Math.PI) * (Math.PI / 180))

      // Draw plane
      ctx.fillStyle = "#f59e0b"
      ctx.beginPath()
      ctx.moveTo(15, 0)
      ctx.lineTo(-10, -8)
      ctx.lineTo(-5, 0)
      ctx.lineTo(-10, 8)
      ctx.closePath()
      ctx.fill()

      ctx.restore()

      // Draw distance and time info
      ctx.fillStyle = "#1e3a8a"
      ctx.font = "bold 18px Arial"
      ctx.textAlign = "center"
      ctx.fillText("Flight Distance: 1,850 km", canvas.width / 2, 40)

      ctx.font = "16px Arial"
      ctx.fillStyle = "#475569"
      ctx.fillText("Flight Duration: ~3.5 hours", canvas.width / 2, 65)

      // Draw progress bar
      ctx.fillStyle = "#e0f2fe"
      ctx.fillRect(canvas.width * 0.15, canvas.height - 60, canvas.width * 0.7, 8)

      ctx.fillStyle = "#3b82f6"
      ctx.fillRect(canvas.width * 0.15, canvas.height - 60, canvas.width * 0.7 * planeProgress, 8)

      ctx.fillStyle = "#1e3a8a"
      ctx.font = "14px Arial"
      ctx.textAlign = "center"
      ctx.fillText(`${Math.round(planeProgress * 100)}%`, canvas.width / 2, canvas.height - 25)

      animationProgress += 0.5
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section id="flights" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-blue-900 text-balance">Flight Route Animation</h2>
        <p className="text-center text-gray-600 mb-8 text-balance">
          Watch your journey from Lahore to Jeddah - the gateway to your spiritual pilgrimage
        </p>
        <div className="bg-blue-50 rounded-lg overflow-hidden shadow-lg border-2 border-blue-200">
          <canvas ref={canvasRef} className="w-full h-96" style={{ display: "block" }} />
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">Departure</h3>
            <p className="text-gray-600">Lahore, Pakistan</p>
            <p className="text-sm text-gray-500 mt-2">International Airport</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">Flight Details</h3>
            <p className="text-gray-600">Distance: 1,850 km</p>
            <p className="text-sm text-gray-500 mt-2">Duration: ~3.5 hours</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">Arrival</h3>
            <p className="text-gray-600">Jeddah, Saudi Arabia</p>
            <p className="text-sm text-gray-500 mt-2">Gateway to Makkah</p>
          </div>
        </div>
      </div>
    </section>
  )
}
