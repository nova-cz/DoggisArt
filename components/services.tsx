"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  Scissors,
  Droplets,
  Sparkles,
  Heart,
  ShieldCheck,
  Syringe,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Scissors,
    title: "Corte Creativo",
    description:
      "Cortes de pelo con estilo unico para que tu mascota luzca increible. Diseños personalizados y creativos.",
    image: "/images/grooming-creative.jpg",
  },
  {
    icon: Droplets,
    title: "Baño Basico",
    description:
      "Baño, secado, cepillado, corte de uñas, limpieza de orejas, limpieza de glandulas, corte higienico y humectante.",
    image: "/images/grooming-basic.jpg",
  },
  {
    icon: Sparkles,
    title: "Spa Canino",
    description:
      "Tratamiento premium con aromaterapia, masajes relajantes y productos de alta calidad para consentir a tu mascota.",
    image: "/images/spa-canino.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Profilaxis sin Anestesia",
    description:
      "Limpieza dental profesional sin anestesia. Cuida la salud bucal de tu mascota de forma segura y sin riesgos.",
    image: "/images/hero-dog.jpg",
  },
  {
    icon: Syringe,
    title: "Pipetas Caninas",
    description:
      "Aplicacion de pipetas antiparasitarias para proteger a tu mascota contra pulgas, garrapatas y parasitos externos.",
    image: "/images/spa-canino.jpg",
  },
  {
    icon: Heart,
    title: "Extras",
    description:
      "Stripping, esmaltado de uñas, depilacion de oidos, limpieza de dientes, deslanado, tintes y tratamientos especiales.",
    image: "/images/grooming-basic.jpg",
  },
]

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    )
  }, [])

  return (
    <section id="servicios" className="py-24 px-4" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary font-serif text-2xl mb-2">
            Nuestros Servicios
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Todo para tu mascota
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Ofrecemos servicios de grooming profesional con los mejores
            productos y todo el amor para tu mascota.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => {
                cardsRef.current[i] = el
              }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1 shadow-sm opacity-0"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={75}
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute bottom-3 left-3 bg-primary/90 p-2 rounded-lg">
                  <service.icon className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <a
                  href={`https://wa.me/522224636361?text=Hola%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  Agendar
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
