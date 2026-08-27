"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useState } from "react"

const slides = [
  {
    title: "Skill Assessment",
    image: "/images/homepage/Carousel/skill-assessment.svg",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/quiz-excellence.svg",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/learning-journey.svg",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/hiring-simplified.svg",
  },
]

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    )
  }

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  const slide = slides[currentSlide]

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f4f8ff] pt-[76px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative min-h-[520px] w-full lg:min-h-[610px]">
        {/* Background / supplied banner */}
        <div className="absolute inset-0">
          <Image
            key={slide.image}
            src={slide.image}
            alt={`${slide.title} banner`}
            fill
            priority={currentSlide === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-6 sm:px-10 lg:min-h-[610px] lg:px-12">
          <div className="max-w-[560px]">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#1769e0]">
              SkillKwiz
            </p>

            <h1 className="text-4xl font-bold leading-[1.05] text-[#111827] sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center rounded-md bg-[#1769e0] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#0f57c5]"
            >
              Explore Now
            </Link>
          </div>
        </div>

        {/* Previous */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/55 sm:left-6"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/55 sm:right-6"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to ${item.title}`}
              className={`rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "h-2.5 w-8 bg-[#1769e0]"
                  : "h-2.5 w-2.5 bg-gray-400/70 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}