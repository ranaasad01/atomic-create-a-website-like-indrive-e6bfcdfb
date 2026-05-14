"use client";
import Link from "next/link";
import { ArrowRight, Star, Shield, MapPin } from 'lucide-react';
import { STATS } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 rounded-full px-4 py-2">
              <Star size={14} className="text-brand-red fill-brand-red" />
              <span className="text-brand-red text-sm font-medium">
                #1 Fair Pricing Ride Platform
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                <span className="text-white">You Set</span>
                <br />
                <span className="gradient-text">the Price.</span>
                <br />
                <span className="text-white">Drivers</span>
                <br />
                <span className="text-white">Compete.</span>
              </h1>
            </div>

            <p className="text-gray-300 text-lg lg:text-xl leading-relaxed max-w-lg">
              No surge pricing. No hidden fees. Propose your fare, watch nearby
              drivers respond in real time, and choose the best offer.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/ride"
                className="group flex items-center justify-center gap-2 bg-brand-red hover:bg-red-600 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-brand-red/30 hover:shadow-brand-red/50 hover:scale-105 text-lg"
              >
                Book a Ride Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/driver"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 text-lg"
              >
                Become a Driver
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Shield size={16} className="text-green-400" />
                <span>Verified Drivers</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="text-brand-red" />
                <span>700+ Cities</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span>4.8 App Rating</span>
              </div>
            </div>

            {/* App download */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#"
                className="flex items-center gap-3 bg-black border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 transition-all hover:scale-105"
              >
                <div className="text-2xl">🍎</div>
                <div>
                  <div className="text-gray-400 text-xs">Download on the</div>
                  <div className="text-white font-semibold text-sm">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 bg-black border border-white/10 hover:border-white/20 rounded-xl px-4 py-3 transition-all hover:scale-105"
              >
                <div className="text-2xl">▶️</div>
                <div>
                  <div className="text-gray-400 text-xs">Get it on</div>
                  <div className="text-white font-semibold text-sm">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Animated illustration */}
          <div className="relative flex items-center justify-center">
            <HeroIllustration />
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div className="text-3xl lg:text-4xl font-black text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg">
      {/* Main card */}
      <div className="glass-card rounded-3xl p-6 shadow-2xl animate-float">
        {/* Map area */}
        <div className="map-container map-grid rounded-2xl h-64 relative overflow-hidden mb-4">
          {/* Route line */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 256">
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E94560" />
                <stop offset="100%" stopColor="#0F3460" />
              </linearGradient>
            </defs>
            <path
              d="M 80 200 Q 150 150 200 120 Q 250 90 320 60"
              stroke="url(#routeGrad)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8 4"
            />
            {/* Pickup pin */}
            <circle cx="80" cy="200" r="8" fill="#22c55e" />
            <circle cx="80" cy="200" r="14" fill="#22c55e" fillOpacity="0.2" />
            {/* Destination pin */}
            <circle cx="320" cy="60" r="8" fill="#E94560" />
            <circle cx="320" cy="60" r="14" fill="#E94560" fillOpacity="0.2" />
            {/* Car icon */}
            <rect x="185" y="108" width="30" height="18" rx="4" fill="#E94560" />
            <rect x="190" y="104" width="20" height="8" rx="2" fill="#E94560" opacity="0.8" />
            <circle cx="191" cy="128" r="4" fill="#1A1A2E" />
            <circle cx="209" cy="128" r="4" fill="#1A1A2E" />
          </svg>

          {/* Driver pins */}
          <div className="absolute top-8 left-12 w-8 h-8 bg-brand-blue rounded-full border-2 border-white/20 flex items-center justify-center text-xs font-bold">
            🚗
          </div>
          <div className="absolute top-16 right-16 w-8 h-8 bg-brand-blue rounded-full border-2 border-white/20 flex items-center justify-center text-xs font-bold">
            🚗
          </div>
          <div className="absolute bottom-12 right-8 w-8 h-8 bg-brand-blue rounded-full border-2 border-white/20 flex items-center justify-center text-xs font-bold">
            🚗
          </div>
        </div>

        {/* Fare negotiation UI */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Your Offer</span>
            <span className="text-brand-red font-bold text-xl">$14.00</span>
          </div>

          {/* Offer cards */}
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-green-500/20 rounded-full flex items-center justify-center text-xs">J</div>
                <div>
                  <div className="text-white text-xs font-medium">James C.</div>
                  <div className="text-gray-400 text-xs">⭐ 4.9 · Toyota Camry</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-bold text-sm">$14.00</div>
                <div className="text-gray-400 text-xs">Accepts!</div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-yellow-500/10 border border-yellow-500/20 rounded-xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-yellow-500/20 rounded-full flex items-center justify-center text-xs">M</div>
                <div>
                  <div className="text-white text-xs font-medium">Maria S.</div>
                  <div className="text-gray-400 text-xs">⭐ 4.8 · Honda Accord</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-yellow-400 font-bold text-sm">$16.00</div>
                <div className="text-gray-400 text-xs">Counter offer</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div className="absolute -top-4 -right-4 bg-brand-red rounded-2xl px-4 py-2 shadow-lg shadow-brand-red/30 animate-bounce-slow">
        <div className="text-white text-xs font-bold">3 drivers nearby!</div>
      </div>
      <div className="absolute -bottom-4 -left-4 bg-green-500 rounded-2xl px-4 py-2 shadow-lg shadow-green-500/30">
        <div className="text-white text-xs font-bold">✓ Ride Confirmed</div>
      </div>
    </div>
  );
}
