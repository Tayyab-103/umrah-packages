import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed Hassan",
      location: "Cairo, Egypt",
      rating: 5,
      text: "Alhamdulillah, the experience was absolutely wonderful. The team took care of everything perfectly. Highly recommended!",
      image: "/muslim-man-avatar.jpg",
    },
    {
      name: "Fatima Al-Rashid",
      location: "Dubai, UAE",
      rating: 5,
      text: "Best Umrah package I've ever experienced. The hotels were excellent and the guides were very knowledgeable about Islamic history.",
      image: "/muslim-woman-avatar.jpg",
    },
    {
      name: "Muhammad Khan",
      location: "London, UK",
      rating: 5,
      text: "Professional service from start to finish. The WhatsApp support was incredibly responsive. Will definitely book again!",
      image: "/muslim-man-avatar.jpg",
    },
    {
      name: "Aisha Ibrahim",
      location: "Toronto, Canada",
      rating: 5,
      text: "My family had an unforgettable spiritual journey. The attention to detail and care shown by the team was exceptional.",
      image: "/muslim-woman-avatar.jpg",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-balance">What Our Pilgrims Say</h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Thousands of satisfied customers have completed their Umrah journey with us
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
