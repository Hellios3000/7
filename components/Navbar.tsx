'use client';
import { useState, useEffect } from 'react';
import { Scissors, Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../store/useCart';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, toggleDrawer } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Послуги', href: '#services' },
    { name: 'Ціни', href: '#prices' },
    { name: 'Майстри', href: '#masters' },
    { name: 'Відгуки', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={cn(
      'fixed w-full z-40 transition-all duration-300 border-b',
      scrolled ? 'bg-white/90 backdrop-blur-md py-3 border-zinc-200' : 'bg-transparent py-6 border-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
          <Scissors className="text-gold-600" />
          <span className={scrolled ? 'text-black' : 'text-white'}>ELITE HAIR</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a 
              key={l.name} 
              href={l.href} 
              className={cn("text-sm font-medium hover:text-gold-600 transition", scrolled ? 'text-zinc-600' : 'text-zinc-200')}
            >
              {l.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDrawer}
            className="relative p-2 rounded-full hover:bg-zinc-100 transition"
          >
            <ShoppingBag className={scrolled ? 'text-black' : 'text-white'} size={24} />
            {items.length > 0 && (
              <span className="absolute top-0 right-0 bg-gold-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {items.length}
              </span>
            )}
          </button>
          <button 
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="text-black" /> : <Menu className={scrolled ? 'text-black' : 'text-white'} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-200 p-4 space-y-4 shadow-xl">
          {links.map(l => (
            <a 
              key={l.name} 
              href={l.href} 
              onClick={() => setMobileOpen(false)}
              className="block text-lg font-medium text-zinc-800"
            >
              {l.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};