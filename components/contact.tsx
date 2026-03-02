"use client"

import { MapPin, Phone, Clock, Mail } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const socialsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    })

    tl.fromTo(
      cardsRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
    ).fromTo(
      socialsRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: "back.out(1.5)" },
      "-=0.2"
    )
  }, [])

  return (
    <section id="contacto" className="py-24 px-4 bg-background" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary font-serif text-2xl mb-2">Contacto</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Visitanos o escribenos
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden border border-border h-80 lg:h-auto shadow-sm relative group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d-98.21!3d19.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAyJzAwLjAiTiA5OMKwMTInMzYuMCJX!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicacion de Doggis Art"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            {[
              {
                icon: MapPin,
                title: "Ubicacion",
                lines: ["Prolongacion 14 Sur, esquina Laguna de San Baltazar, Puebla"],
                action: { text: "Como llegar", href: "https://maps.google.com/?q=Prolongacion+14+Sur+esquina+Laguna+de+San+Baltazar+Puebla" }
              },
              {
                icon: Phone,
                title: "WhatsApp",
                lines: ["222 463 6361"],
                action: { text: "Enviar mensaje", href: "https://wa.me/522224636361?text=Hola%20quiero%20informacion" }
              },
              {
                icon: Mail,
                title: "Correo",
                lines: ["jhoanaescola@gmail.com"],
                action: { text: "Enviar correo", href: "mailto:jhoanaescola@gmail.com" }
              },
              {
                icon: Clock,
                title: "Horario",
                lines: ["Lunes a Sabado: 9:00 AM - 6:00 PM", "Domingo: Previa cita"],
              }
            ].map((item, i) => (
              <div
                key={i}
                ref={(el) => { cardsRef.current[i] = el }}
                className="group bg-card rounded-2xl border border-border/60 hover:border-primary/40 p-6 flex items-start gap-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden opacity-0"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100 pointer-events-none" />
                <div className="bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground p-3.5 rounded-2xl flex-shrink-0 transition-colors duration-300 z-10">
                  <item.icon className="w-5 h-5 text-primary group-hover:text-current transition-colors" />
                </div>
                <div className="z-10 mt-0.5">
                  <h3 className="font-bold text-lg text-foreground mb-1.5">{item.title}</h3>
                  {item.lines.map((line, idx) => (
                    <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                      {line}
                    </p>
                  ))}
                  {item.action && (
                    <a
                      href={item.action.href}
                      target={item.action.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-block mt-3 text-sm text-primary font-semibold relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                    >
                      {item.action.text}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a
                ref={(el) => { socialsRef.current[0] = el }}
                href="https://www.facebook.com/EsteticaCaninaGroomerJoan"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 bg-card border border-border hover:border-[#1877F2]/50 hover:bg-[#1877F2]/5 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 opacity-0"
                aria-label="Facebook de Doggis Art"
              >
                <svg className="w-5 h-5 group-hover:text-[#1877F2] transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
              <a
                ref={(el) => { socialsRef.current[1] = el }}
                href="https://www.instagram.com/doggis_art/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 bg-card border border-border hover:border-[#E4405F]/50 hover:bg-[#E4405F]/5 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 opacity-0"
                aria-label="Instagram de Doggis Art"
              >
                <svg className="w-5 h-5 group-hover:text-[#E4405F] transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>
              <a
                ref={(el) => { socialsRef.current[2] = el }}
                href="https://www.tiktok.com/@doggisart"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 bg-card border border-border hover:border-foreground/50 hover:bg-foreground/5 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 opacity-0"
                aria-label="TikTok de Doggis Art"
              >
                <svg className="w-5 h-5 group-hover:text-foreground transition-colors" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
