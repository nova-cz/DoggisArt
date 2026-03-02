"use client"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  {
    src: "/images/hero-dog.jpg",
    alt: "Perrito estilizado con moño",
  },
  {
    src: "/images/grooming-basic.jpg",
    alt: "Grooming basico de poodle",
  },
  {
    src: "/images/grooming-creative.jpg",
    alt: "Corte creativo con colores",
  },
  {
    src: "/images/spa-canino.jpg",
    alt: "Spa canino relajante",
  },
  {
    src: "/images/course-grooming.jpg",
    alt: "Curso de grooming profesional",
  },
  {
    src: "/images/grooming-basic.jpg",
    alt: "Resultado de baño basico",
  },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.fromTo(
      itemsRef.current,
      { opacity: 0, scale: 0.9, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    )
  }, [])

  return (
    <section id="galeria" className="py-24 px-4 bg-secondary/30" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary font-serif text-2xl mb-2">Galeria</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Nuestros trabajos
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Mira los resultados de nuestro trabajo. Cada mascota sale hermosa y
            feliz.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              ref={(el) => {
                itemsRef.current[i] = el
              }}
              onClick={() => setSelectedImage(img.src)}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer opacity-0 ${i === 0 ? "md:row-span-2 h-64 md:h-auto" : "h-48 md:h-64"
                }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                quality={75}
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-[#2d1f14]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de imagen"
        >
          <div className="relative w-full max-w-3xl aspect-square">
            <Image
              src={selectedImage}
              alt="Imagen ampliada"
              fill
              className="object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  )
}
