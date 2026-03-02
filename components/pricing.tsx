"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const pricingData = [
  {
    category: "Baño Basico",
    description:
      "Baño, secado, cepillado, corte de uñas, limpieza de orejas, limpieza de glandulas, corte higienico, humectante en nariz y patitas",
    sizes: [
      { size: "Chico", price: "$250" },
      { size: "Mediano", price: "$350" },
      { size: "Grande", price: "$450" },
    ],
  },
  {
    category: "Baño + Corte",
    description:
      "Incluye todo el baño basico mas corte de pelo a tijera o maquina con el estilo que prefieras",
    sizes: [
      { size: "Chico", price: "$350" },
      { size: "Mediano", price: "$450" },
      { size: "Grande", price: "$550" },
    ],
  },
  {
    category: "Mantenimiento",
    description:
      "Precio especial para mascotas que atienden a sus citas quincenalmente",
    sizes: [
      { size: "Chico", price: "$200" },
      { size: "Mediano", price: "$300" },
      { size: "Grande", price: "$400" },
    ],
  },
]

const extras = [
  { service: "Profilaxis sin anestesia", price: "$400" },
  { service: "Pipetas caninas", price: "Desde $150" },
  { service: "Deslanado", price: "Desde $100" },
  { service: "Tintes creativos", price: "Desde $150" },
  { service: "Esmaltado de uñas", price: "$80" },
  { service: "Stripping", price: "Desde $200" },
  { service: "Tratamientos especiales", price: "Desde $150" },
]

export function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const extrasRef = useRef<HTMLDivElement>(null)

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
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "back.out(1.2)" }
    ).fromTo(
      extrasRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    )
  }, [])

  return (
    <section id="precios" className="py-24 px-4 bg-secondary/20" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary font-serif text-2xl mb-2">Precios</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Tarifas transparentes
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Precios accesibles con la mejor calidad. Todos nuestros servicios
            incluyen productos premium para el cuidado de tu mascota.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {pricingData.map((item, i) => (
            <div
              key={item.category}
              ref={(el) => { cardsRef.current[i] = el }}
              className={`group relative bg-card rounded-3xl p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 opacity-0 ${i === 1
                ? "border border-primary/50 ring-2 ring-primary/10 shadow-primary/5"
                : "border border-border/60 hover:border-primary/30"
                }`}
            >
              {i === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-primary/30 z-10">
                  Popular
                </div>
              )}
              {i === 1 && (
                <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              )}

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
                  {item.category}
                </h3>
                <p className="text-sm text-muted-foreground mb-8 leading-relaxed text-center h-16">
                  {item.description}
                </p>
                <div className="space-y-3 mb-8">
                  {item.sizes.map((s) => (
                    <div
                      key={s.size}
                      className="flex items-center justify-between bg-secondary/40 group-hover:bg-secondary/70 transition-colors rounded-2xl px-5 py-3.5"
                    >
                      <span className="text-sm text-foreground font-semibold">
                        {s.size}
                      </span>
                      <span className="text-lg font-bold text-primary">
                        {s.price}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href={`https://wa.me/522224636361?text=Hola%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(item.category)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-4 rounded-full text-sm font-bold transition-all duration-300 active:scale-95 ${i === 1
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5"
                    : "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
                    }`}
                >
                  Agendar Cita
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Extras Table */}
        <div
          ref={extrasRef}
          className="bg-card rounded-3xl border border-border/60 p-8 shadow-sm opacity-0 hover:border-primary/30 transition-colors duration-300"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground inline-block relative after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-1 after:bg-primary after:rounded-full">
              Servicios Extra
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {extras.map((e) => (
              <div
                key={e.service}
                className="flex items-center justify-between bg-background border border-border/40 hover:border-primary/30 hover:shadow-md transition-all duration-300 rounded-2xl px-5 py-4"
              >
                <span className="text-sm font-medium text-foreground">{e.service}</span>
                <span className="text-sm font-bold text-primary ml-4 flex-shrink-0 bg-primary/10 px-3 py-1 rounded-full">
                  {e.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
