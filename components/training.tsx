import Image from "next/image"
import {
  GraduationCap,
  Clock,
  Users,
  Award,
  CheckCircle2,
  BookOpen,
  Scissors,
  Star,
  Sparkles,
} from "lucide-react"

const courseModules = [
  "Anatomia y razas caninas",
  "Manejo y sujecion segura",
  "Tecnicas de baño profesional",
  "Secado y cepillado por tipo de pelo",
  "Corte con tijera y maquina",
  "Corte creativo y de exposicion",
  "Limpieza dental (profilaxis sin anestesia)",
  "Stripping y deslanado",
  "Tintes y tratamientos especiales",
  "Atencion al cliente y manejo de negocio",
]

const courseHighlights = [
  {
    icon: Clock,
    label: "Duracion",
    value: "3 meses",
  },
  {
    icon: Users,
    label: "Grupos reducidos",
    value: "Max. 6 alumnos",
  },
  {
    icon: BookOpen,
    label: "Modalidad",
    value: "Teorico-practico",
  },
  {
    icon: Award,
    label: "Certificado",
    value: "Con validez",
  },
]

const benefits = [
  "Practica con modelos reales desde el primer dia",
  "Material y herramientas incluidas durante el curso",
  "Certificado al finalizar con validez profesional",
  "Acceso a grupo de apoyo post-curso",
  "Asesoria para iniciar tu propio negocio",
  "Descuentos en productos y herramientas profesionales",
]

const beginnerModules = [
  "Introduccion al mundo del grooming",
  "Conocimiento de razas y tipos de pelo",
  "Herramientas basicas y su uso correcto",
  "Tecnicas de baño paso a paso",
  "Secado profesional y cepillado",
  "Cortes basicos con tijera y maquina",
  "Limpieza de orejas, uñas y glandulas",
  "Manejo seguro del perro en mesa",
]

export function Training() {
  return (
    <section id="capacitacion" className="py-24 px-4 bg-secondary/50">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <GraduationCap className="w-4 h-4" />
            Area de Capacitacion
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            Aprende Grooming Profesional
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Conviertete en un groomer profesional con nuestros cursos. Aprende
            todas las tecnicas de estetica canina de la mano de expertos con
            anos de experiencia.
          </p>
        </div>

        {/* Course: Estetica Canina desde 0 */}
        <div className="bg-card rounded-3xl border border-primary/30 overflow-hidden mb-8 shadow-sm">
          <div className="bg-primary/5 border-b border-primary/20 px-8 py-4 flex items-center gap-3">
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Nuevo
            </div>
            <span className="text-sm font-semibold text-foreground">
              Ideal para principiantes
            </span>
          </div>
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-5 h-5 text-primary" />
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                  Curso para Principiantes
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
                Estetica Canina desde Cero
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                No necesitas experiencia previa. Este curso esta diseñado para
                quienes quieren iniciar en el mundo del grooming desde cero.
                Aprende las bases, tecnicas fundamentales y todo lo necesario
                para dar tus primeros pasos como groomer profesional.
              </p>

              {/* Beginner Modules */}
              <div className="space-y-2 mb-6">
                {beginnerModules.map((mod, i) => (
                  <div key={mod} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-md flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {mod}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs font-medium">
                  Sin experiencia requerida
                </span>
                <span className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs font-medium">
                  Certificado incluido
                </span>
                <span className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs font-medium">
                  Practica real
                </span>
              </div>

              <a
                href="https://wa.me/522224636361?text=Hola%20quiero%20informes%20sobre%20el%20curso%20de%20estetica%20canina%20desde%20cero"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center active:scale-95"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.596-.798-6.363-2.139l-.444-.336-2.633.883.883-2.633-.336-.444A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Pedir Informes del Curso
              </a>
            </div>

            <div className="relative h-72 lg:h-auto">
              <Image
                src="/images/course-grooming.jpg"
                alt="Curso de estetica canina desde cero"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-card/10" />
            </div>
          </div>
        </div>

        {/* Main Course Card - Profesional */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden mb-12 shadow-sm">
          <div className="grid lg:grid-cols-2">
            {/* Image Side */}
            <div className="relative h-72 lg:h-auto">
              <Image
                src="/images/course-grooming.jpg"
                alt="Curso de grooming profesional en Doggis Art"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/10" />
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                <Star className="w-4 h-4" />
                Curso Mas Popular
              </div>
            </div>

            {/* Content Side */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <Scissors className="w-5 h-5 text-primary" />
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                  Curso Completo
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
                Curso de Grooming Profesional Canino
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Domina todas las tecnicas de estetica canina: desde el baño
                basico hasta cortes creativos, tintes y tratamientos
                especiales. Curso 100% practico con modelos reales y
                certificacion profesional.
              </p>

              {/* Highlights Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {courseHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 bg-secondary/70 rounded-xl p-3"
                  >
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/522224636361?text=Hola%20me%20interesa%20el%20curso%20de%20grooming%20profesional"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center active:scale-95"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.387 0-4.596-.798-6.363-2.139l-.444-.336-2.633.883.883-2.633-.336-.444A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Inscribirme al Curso
              </a>
            </div>
          </div>
        </div>

        {/* Two-column: Modules + Benefits */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Course Modules */}
          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2.5 rounded-xl">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Temario Curso Profesional
              </h3>
            </div>
            <div className="space-y-3">
              {courseModules.map((module, index) => (
                <div
                  key={module}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/70 transition-colors"
                >
                  <span className="flex-shrink-0 w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-muted-foreground leading-relaxed pt-0.5">
                    {module}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-accent/30 p-2.5 rounded-xl">
                <Award className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Lo que incluye
              </h3>
            </div>
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/70 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl p-6">
              <p className="text-sm text-foreground italic leading-relaxed">
                {'"'}Gracias a Doggis Art aprendi todo lo necesario para iniciar
                mi propia estetica canina. El curso es super completo y las
                maestras son increibles.{'"'}
              </p>
              <p className="mt-3 text-xs text-muted-foreground font-semibold">
                — Alumna certificada, Generacion 2025
              </p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-12 bg-primary/10 rounded-2xl border border-primary/20 p-8 md:p-12 text-center shadow-sm">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-balance">
            Proxima generacion: Inscripciones abiertas
          </h3>
          <p className="text-muted-foreground max-w-lg mx-auto mb-6 text-pretty">
            No pierdas la oportunidad de convertirte en un groomer profesional.
            Lugares limitados, pregunta por las facilidades de pago.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/522224636361?text=Hola%20quiero%20informes%20sobre%20el%20curso%20de%20grooming"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 active:scale-95 text-center"
            >
              Pedir Informes
            </a>
            <a
              href="https://www.instagram.com/doggis_art/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-background border border-border/60 hover:border-primary/50 text-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 active:scale-95 text-center"
            >
              Ver en Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
