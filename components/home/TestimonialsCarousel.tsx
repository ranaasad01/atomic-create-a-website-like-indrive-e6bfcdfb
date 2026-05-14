"use client";
import { useState } from "react";
import { ChevronDown, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2 mb-6">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">Real Stories</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            What Our <span className="gradient-text">Community</span> Says
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Millions of passengers and drivers trust RideFair for fair, transparent rides every day.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="glass-card rounded-3xl p-10 text-center relative">
            <div className="text-6xl text-brand-red/20 font-serif absolute top-6 left-8">&ldquo;</div>
            <div className="flex justify-center mb-4">
              {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-200 text-xl leading-relaxed mb-8 italic">
              &ldquo;{TESTIMONIALS[current].text}&rdquo;
            </p>
            <div className="flex items-center justify-center gap-4">
              <img
                src={TESTIMONIALS[current].avatar}
                alt={TESTIMONIALS[current].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-brand-red/30"
              />
              <div className="text-left">
                <div className="text-white font-bold">{TESTIMONIALS[current].name}</div>
                <div className="text-gray-400 text-sm">
                  {TESTIMONIALS[current].role} · {TESTIMONIALS[current].city}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 bg-white/5 hover:bg-brand-red rounded-full flex items-center justify-center transition-colors"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={"w-2 h-2 rounded-full transition-all " + (i === current ? "bg-brand-red w-6" : "bg-white/20")}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 bg-white/5 hover:bg-brand-red rounded-full flex items-center justify-center transition-colors"
            >
              <ArrowRight size={18} className="text-white" />
            </button>
          </div>
        </div>

        {/* All testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((t) => (
            <div key={t.id} className="glass-card rounded-2xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role} · {t.city}</div>
                </div>
                <div className="ml-auto flex">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
