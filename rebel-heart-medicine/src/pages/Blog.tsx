import React from 'react';
import { motion } from 'motion/react';
import { Search, ArrowRight, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Science of Breath: How Conscious Breathing Rewires Your Nervous System',
      excerpt: 'Discover the physiological impact of breathwork and why it is the most powerful tool for emotional regulation.',
      category: 'Breathwork',
      date: 'Feb 28, 2024',
      author: 'Beau Bowker',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      title: 'Heart Opening: The Ancient Wisdom of Ceremonial Cacao',
      excerpt: 'Exploring the history and benefits of the "Food of the Gods" and how to use it in your daily practice.',
      category: 'Cacao',
      date: 'Feb 15, 2024',
      author: 'Beau Bowker',
      image: 'https://images.unsplash.com/photo-1544787210-2827443cb69b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      title: 'Energy Hygiene: 5 Practices to Protect Your Field in a Modern World',
      excerpt: 'Learn how to clear stagnant energy and maintain your energetic boundaries as a sensitive soul.',
      category: 'Reiki',
      date: 'Feb 02, 2024',
      author: 'Beau Bowker',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="py-32 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">The Content Hub</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Sacred <span className="italic">Insights</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Exploring the intersection of ancient wisdom and modern living.
            </p>
          </div>

          {/* Search/Filter */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
            <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto no-scrollbar">
              {['All', 'Breathwork', 'Reiki', 'Cacao', 'Mentorship'].map((cat) => (
                <button key={cat} className="px-6 py-2 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap hover:border-brand-gold transition-all">
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-2 text-xs focus:outline-none focus:border-brand-gold"
              />
            </div>
          </div>

          {/* Post Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {posts.map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="aspect-video rounded-2xl overflow-hidden mb-8 relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-gold text-brand-dark text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest text-white/40 mb-4">
                  <span className="flex items-center gap-2"><Clock size={12} /> {post.date}</span>
                  <span className="flex items-center gap-2"><User size={12} /> {post.author}</span>
                </div>
                <h3 className="text-2xl font-serif mb-4 group-hover:text-brand-gold transition-colors leading-tight">{post.title}</h3>
                <p className="text-white/60 text-sm mb-8 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-gold group-hover:gap-4 transition-all">
                  Read More <ArrowRight size={16} className="ml-2" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
