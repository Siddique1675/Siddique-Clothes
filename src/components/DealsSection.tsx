import React, { useState, useEffect } from 'react';
import { Tag, Copy, Check, Clock, Sparkles } from 'lucide-react';

export const DealsSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText('WEEK20');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="deals" className="py-12 my-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        
        {/* Background Accents */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Limited Time Weekly Promo
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Exclusive Offer <span className="underline decoration-yellow-300">20% off</span> This Week
            </h2>

            <p className="text-rose-100 text-base font-medium max-w-lg">
              Apply discount code <strong className="text-white bg-white/20 px-2 py-0.5 rounded font-mono">WEEK20</strong> at checkout on any order over $35. Includes all Supima cotton essentials & plush outerwear.
            </p>

            {/* Countdown Box */}
            <div className="pt-2 flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-yellow-300 mr-2">
                <Clock className="w-4 h-4 animate-spin" />
                <span>Offer Expires In:</span>
              </div>
              <div className="flex gap-2 text-center font-mono font-black">
                <div className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl border border-white/30 min-w-[50px]">
                  <span className="text-xl block text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-rose-200">Hours</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl border border-white/30 min-w-[50px]">
                  <span className="text-xl block text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-rose-200">Mins</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl border border-white/30 min-w-[50px]">
                  <span className="text-xl block text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-rose-200">Secs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Coupon Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="bg-white text-gray-900 rounded-3xl p-6 shadow-2xl border border-rose-100 max-w-sm w-full text-center space-y-4 transform hover:scale-105 transition">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <Tag className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs font-black uppercase text-red-500 tracking-widest block">
                  Siddique Clothes Coupon
                </span>
                <h3 className="text-2xl font-black text-gray-900 mt-1">
                  20% OFF DISCOUNT
                </h3>
              </div>

              <div className="bg-dashed bg-gray-100 border-2 border-dashed border-red-300 rounded-2xl p-3 flex items-center justify-between">
                <span className="font-mono font-black text-2xl text-red-600 tracking-wider">
                  WEEK20
                </span>
                <button
                  onClick={handleCopy}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-gray-500 font-semibold">
                Valid for all existing & new members. Auto-applied in shopping bag.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
