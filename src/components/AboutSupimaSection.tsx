import React from 'react';
import { Sparkles, ShieldCheck, HeartHandshake, Sun, Droplets, Feather } from 'lucide-react';

export const AboutSupimaSection: React.FC = () => {
  const features = [
    {
      icon: Feather,
      title: 'Ultra-Soft Cloud Texture',
      description: 'Extra-long staple fibers create an exceptionally fine surface that gets smoother with every single wash.',
    },
    {
      icon: Droplets,
      title: 'Vivid Color Retention',
      description: 'Denser fibers absorb dyes deeply, keeping rich crimson, coral, and white tones bright for years.',
    },
    {
      icon: ShieldCheck,
      title: '50% Stronger & Durable',
      description: 'Resists fraying, pilling, tearing, and stretching, ensuring your wardrobe stays timeless.',
    },
    {
      icon: Sun,
      title: '100% US-Grown Sustainable',
      description: 'Responsibly cultivated on licensed family farms in California using water-efficient precision agriculture.',
    },
  ];

  return (
    <section id="about" className="py-16 bg-gradient-to-b from-white via-rose-50/30 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-3.5 py-1 bg-red-100 text-red-600 rounded-full text-xs font-black uppercase tracking-widest inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            The Supima Cotton Difference
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Crafted from the World’s Finest Cotton
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg font-medium leading-relaxed">
            At Siddique Clothes, we refuse to compromise. Less than 1% of the world’s cotton qualifies as authentic US-Grown Supima. Experience true luxury every time you wear it.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-rose-100/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-red-500 text-white flex items-center justify-center mb-6 shadow-md shadow-red-500/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-sm font-medium text-gray-600 leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quality Banner Card */}
        <div className="mt-12 bg-gray-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 z-10 max-w-2xl">
            <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs uppercase tracking-wider">
              <HeartHandshake className="w-4 h-4" />
              <span>Certified Sustainable Craftsmanship</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Feel the Difference or Get a 100-Day Full Refund
            </h3>
            <p className="text-gray-300 text-sm sm:text-base font-medium">
              Every Siddique Clothes garment comes backed by our 100-Day Happiness Guarantee. Enjoy free shipping and effortless 30-day returns.
            </p>
          </div>

          <div className="z-10 shrink-0">
            <a
              href="#shop"
              className="inline-block bg-red-500 hover:bg-red-600 text-white font-extrabold px-8 py-4 rounded-full shadow-lg transition transform hover:scale-105 active:scale-95 text-center"
            >
              Shop Supima Basics
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
