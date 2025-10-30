"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "What is included in the Umrah packages?",
      answer:
        "Our packages include accommodation, guided Zayarat tours, airport transfers, meals (varies by package), and 24/7 customer support. Each package tier offers different levels of comfort and services.",
    },
    {
      question: "How far in advance should I book?",
      answer:
        "We recommend booking at least 2-3 months in advance to secure the best hotels and flight options. However, we can accommodate last-minute bookings based on availability.",
    },
    {
      question: "Do you provide visa assistance?",
      answer:
        "Yes, we provide complete visa assistance and guidance. Our team will help you with all documentation and requirements for your Umrah visa.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Cancellations made 30 days before departure receive a full refund. Cancellations within 30 days may incur a 20% cancellation fee. Please contact us for specific details.",
    },
    {
      question: "Are group discounts available?",
      answer:
        "Yes! We offer special discounts for groups of 10 or more people. Contact us via WhatsApp to discuss your group requirements and get a customized quote.",
    },
    {
      question: "What languages do your guides speak?",
      answer:
        "Our guides are multilingual and can conduct tours in Arabic, English, Urdu, and other languages. Please specify your preference when booking.",
    },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-balance">Frequently Asked Questions</h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Find answers to common questions about our Umrah packages
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                  <ChevronDown
                    size={24}
                    className={`text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  />
                </div>
              </CardHeader>

              {openIndex === index && (
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-primary/10 rounded-lg text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <p className="text-lg font-semibold text-primary">Contact us on WhatsApp for personalized assistance</p>
        </div>
      </div>
    </section>
  )
}
