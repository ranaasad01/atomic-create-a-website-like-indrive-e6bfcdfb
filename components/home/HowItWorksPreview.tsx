import Link from "next/link";
import { MapPin, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_PASSENGER } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  MapPin: <MapPin size={28} />,
  Users: <Users size={28} />,
  CheckCircle: <CheckCircle size={28} />,
};

export default function HowItWorksPreview() {
  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-brand-red/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-blue/30 rounded-full px-4 py-2 mb-6">
            <span className="text-blue-400 text-sm font-medium">Simple Process</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            How <span className="gradient-text">RideFair</span> Works
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three simple steps to get a fair ride at a price you choose.
            No algorithms, no surge pricing — just honest negotiation.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-px bg-gradient-to-r from-brand-red/50 via-brand-blue/50 to-brand-red/50" />

          {HOW_IT_WORKS_PASSENGER.map((step, index) => (
            <div
              key={step.step}
              className="relative glass-card rounded-3xl p-8 text-center card-hover group"
            >
              {/* Step number */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-brand-red rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-brand-red/30">
                {step.step}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 bg-brand-red/10 border border-brand-red/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all duration-300">
                {iconMap[step.icon] || <MapPin size={28} />}
              </div>

              <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-brand-red hover:text-red-400 font-semibold transition-colors group"
          >
            See the full process for drivers too
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Passenger vs Driver toggle preview */}
        <div className="mt-20 grid md:grid-cols-2 gap-8">
          <div className="glass-card rounded-3xl p-8 border border-brand-red/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-red/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🧑‍💼</span>
              </div>
              <div>
                <div className="text-white font-bold">For Passengers</div>
                <div className="text-gray-400 text-sm">Set your own fare</div>
              </div>
            </div>
            <ul className="space-y-3">
              {["Name your price before booking", "Compare multiple driver offers", "No surge pricing ever", "Full transparency on fees"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/ride" className="mt-6 block text-center bg-brand-red hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors">
              Book a Ride
            </Link>
          </div>

          <div className="glass-card rounded-3xl p-8 border border-brand-blue/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-blue/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🚗</span>
              </div>
              <div>
                <div className="text-white font-bold">For Drivers</div>
                <div className="text-gray-400 text-sm">Choose your rides</div>
              </div>
            </div>
            <ul className="space-y-3">
              {["Accept rides that pay what you want", "Counter-offer on any request", "Set your own schedule", "Instant payouts after each trip"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/driver" className="mt-6 block text-center bg-brand-blue hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors">
              Start Driving
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
