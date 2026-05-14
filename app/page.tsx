export const dynamic = "force-dynamic";
import HeroSection from "@/components/home/HeroSection";
import HowItWorksPreview from "@/components/home/HowItWorksPreview";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import SafetyHighlights from "@/components/home/SafetyHighlights";
import Link from "next/link";
import { MapPin, Star, ArrowRight, CheckCircle, DollarSign, Clock, Zap } from 'lucide-react';
import { CITIES, STATS } from "@/lib/constants";

function PricingTransparency() {
  return (
    <section className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 rounded-full px-4 py-2 mb-6">
            <DollarSign size={14} className="text-brand-red" />
            <span className="text-brand-red text-sm font-medium">Fair Pricing Model</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No black-box algorithms. No surge pricing. Just honest negotiation between you and your driver.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: "🚫",
              title: "No Surge Pricing",
              desc: "We never multiply fares during peak hours. Your proposed fare is always the starting point.",
              color: "brand-red",
            },
            {
              icon: "💬",
              title: "Real Negotiation",
              desc: "Drivers can accept your fare, counter-offer, or decline. You choose the best deal.",
              color: "brand-blue",
            },
            {
              icon: "💰",
              title: "Low Platform Fee",
              desc: "We charge just 10% platform fee — far lower than competitors. More money stays with drivers.",
              color: "green-500",
            },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-3xl p-8 text-center card-hover">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="grid grid-cols-3 bg-white/5 px-6 py-4">
            <div className="text-gray-400 text-sm font-medium">Feature</div>
            <div className="text-center text-brand-red font-bold">RideFair</div>
            <div className="text-center text-gray-400 font-medium">Others</div>
          </div>
          {[
            ["Surge Pricing", "Never", "Up to 5x"],
            ["Platform Fee", "10%", "25-30%"],
            ["Fare Negotiation", "✓ Yes", "✗ No"],
            ["Driver Choice", "✓ Full control", "✗ Assigned"],
            ["Instant Payout", "✓ After each trip", "Weekly"],
            ["Price Transparency", "✓ 100%", "Partial"],
          ].map(([feature, ours, theirs]) => (
            <div key={feature} className="grid grid-cols-3 px-6 py-4 border-t border-white/5 hover:bg-white/2 transition-colors">
              <div className="text-gray-300 text-sm">{feature}</div>
              <div className="text-center text-green-400 text-sm font-medium">{ours}</div>
              <div className="text-center text-gray-500 text-sm">{theirs}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CityCoverage() {
  const featured = CITIES.slice(0, 6);
  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 rounded-full px-4 py-2 mb-6">
            <MapPin size={14} className="text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Global Coverage</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Available in <span className="gradient-text">700+ Cities</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From New York to Nairobi, RideFair is expanding fast. Find us in your city.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {featured.map((city) => (
            <div key={city.name} className="relative rounded-2xl overflow-hidden group card-hover h-40">
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-white font-bold">{city.name}</div>
                <div className="text-gray-300 text-xs">{city.country} · {city.drivers.toLocaleString()} drivers</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/cities"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-2xl transition-all"
          >
            View All Cities
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AppDownloadSection() {
  return (
    <section className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 via-transparent to-brand-blue/10" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="text-6xl mb-6">📱</div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
              Get the <span className="gradient-text">RideFair</span> App
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
              Download the app and start saving on every ride. Available on iOS and Android.
              Over 10 million downloads worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <a href="#" className="flex items-center gap-4 bg-black border border-white/10 hover:border-white/20 rounded-2xl px-6 py-4 transition-all hover:scale-105 group">
                <div className="text-4xl">🍎</div>
                <div className="text-left">
                  <div className="text-gray-400 text-xs">Download on the</div>
                  <div className="text-white font-bold text-lg">App Store</div>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 bg-black border border-white/10 hover:border-white/20 rounded-2xl px-6 py-4 transition-all hover:scale-105 group">
                <div className="text-4xl">▶️</div>
                <div className="text-left">
                  <div className="text-gray-400 text-xs">Get it on</div>
                  <div className="text-white font-bold text-lg">Google Play</div>
                </div>
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span>4.8 App Store Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-green-400" />
                <span>10M+ Downloads</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-brand-red" />
                <span>Instant Booking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksPreview />
      <PricingTransparency />
      <SafetyHighlights />
      <CityCoverage />
      <TestimonialsCarousel />
      <AppDownloadSection />
    </>
  );
}
