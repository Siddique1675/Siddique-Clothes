import React from 'react';
import { CUSTOMER_REVIEWS } from '../data/products';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-rose-50/40 border-y border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-black uppercase tracking-wider mb-2">
            <Star className="w-3.5 h-3.5 fill-current text-yellow-500" />
            <span>453,000+ Verified Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Loved by Fashion Lovers Worldwide
          </h2>
          <p className="mt-2 text-gray-600 text-sm sm:text-base font-medium">
            Read real feedback from members who wear our Supima cotton and statement outerwear every day.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CUSTOMER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-3xl border border-rose-100 shadow-sm hover:shadow-md transition flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-rose-100" />

              <div>
                {/* Rating stars */}
                <div className="flex text-yellow-400 gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 font-medium text-sm sm:text-base leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-red-400"
                  />
                  <div>
                    <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-1">
                      <span>{rev.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </h4>
                    <span className="text-[11px] text-gray-500 font-medium block">
                      {rev.location}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] bg-rose-50 text-red-600 font-extrabold px-2 py-1 rounded">
                  Verified Buyer
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
