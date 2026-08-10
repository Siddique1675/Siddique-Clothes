import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/products';
import { BlogPost } from '../types';
import { Clock, BookOpen, ArrowRight, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-red-500 mb-2 block">
            Fashion Editorial & Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Style Notes & Cotton Guides
          </h2>
          <p className="mt-2 text-gray-600 text-sm sm:text-base font-medium">
            Styling tips, sustainable textile insights, and seasonal trends curated by our fashion directors.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-slate-50 rounded-3xl overflow-hidden border border-rose-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-rose-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-red-600 font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-red-500" />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="font-extrabold text-xl text-gray-900 group-hover:text-red-500 transition-colors mb-3 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm font-medium line-clamp-3 leading-relaxed">
                    {post.snippet}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <span className="text-xs font-bold text-red-500 group-hover:text-red-600 flex items-center gap-1">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-rose-100"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-black uppercase rounded-full inline-block mb-3">
                {selectedPost.category}
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 leading-tight">
                {selectedPost.title}
              </h2>

              <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 pb-4 mb-6 border-b border-gray-100">
                <span className="flex items-center gap-1.5 text-gray-900">
                  <User className="w-4 h-4 text-red-500" />
                  {selectedPost.author}
                </span>
                <span>•</span>
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <div className="rounded-2xl overflow-hidden mb-6 aspect-16/9 bg-rose-50">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-rose text-gray-700 text-sm sm:text-base font-medium space-y-4 leading-relaxed">
                {selectedPost.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-full font-bold text-sm transition"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
