'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Sparkles, 
  Star, 
  ArrowRight, 
  Users, 
  Award, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { LeadForm } from '../components/LeadForm';
import { Modal } from '../components/ui/Modal';
import { useCart } from '../store/useCart';
import { faqSchema } from '../lib/schema';

export default function LandingPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { addItem } = useCart();

  const services = [
    {
      id: 's1',
      title: 'Стильні Стрижки',
      desc: 'Від класики до трендових форм. Ми підберемо ідеальну стрижку під ваш тип обличчя.',
      price: 600,
      icon: <Sparkles className="text-gold-500" />
    },
    {
      id: 's2',
      title: 'Складне Фарбування',
      desc: 'Airtouch, Shatush, Balayage. Плавні переходи та здоровий блиск вашого волосся.',
      price: 2500,
      icon: <Zap className="text-gold-500" />
    },
    {
      id: 's3',
      title: 'Догляд та Кератин',
      desc: 'Відновлення структури, зволоження та ідеальна гладкість на довгі місяці.',
      price: 1800,
      icon: <ShieldCheck className="text-gold-500" />
    }
  ];

  const faqs = [
    { q: 'Скільки часу займає складне фарбування?', a: 'Від 3 до 5 годин залежно від густоти та довжини волосся.' },
    { q: 'Які бренди косметики ви використовуєте?', a: 'Ми працюємо виключно з преміальними лінійками L\'Oreal Professionnel, Davines та Olaplex.' },
    { q: 'Чи є у вас парковка?', a: 'Так, для клієнтів салону передбачена безкоштовна парковка безпосередньо біля входу.' },
    { q: 'Як записатися до конкретного майстра?', a: 'При онлайн-бронюванні ви можете обрати будь-якого вільного спеціаліста в списку.' }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* JSON-LD FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80" 
            alt="Interior Salon Kyiv" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gold-600/20 text-gold-400 px-4 py-2 rounded-full text-sm font-bold border border-gold-600/30 mb-6 inline-block">
              Перукарня року 2023 в Києві
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight">
              ВАШ СТИЛЬ — <br /> <span className="gradient-text">НАША ПРИСТРАСТЬ</span>
            </h1>
            <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
              Професійний догляд, який підкреслює вашу індивідуальність. Отримайте знижку -20% на перше відвідування.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-gold-600 hover:bg-gold-500 text-white px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-xl shadow-gold-600/20"
              >
                Записатися Онлайн <ArrowRight size={20} />
              </button>
              <a 
                href="#services"
                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-5 rounded-full font-bold text-lg transition"
              >
                Наші Послуги
              </a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-12 text-white/50 animate-pulse">
          <div className="flex flex-col items-center"><Award size={24} /> <span className="text-[10px] mt-1">TOP RATED</span></div>
          <div className="flex flex-col items-center"><Users size={24} /> <span className="text-[10px] mt-1">10K+ CLIENTS</span></div>
          <div className="flex flex-col items-center"><ShieldCheck size={24} /> <span className="text-[10px] mt-1">SAFE CARE</span></div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Послуги, які ми надаємо</h2>
            <div className="h-1.5 w-20 bg-gold-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.id} className="p-8 border border-zinc-100 rounded-2xl hover:shadow-2xl transition duration-500 bg-zinc-50/50 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-md flex items-center justify-center mb-6 group-hover:bg-gold-600 group-hover:text-white transition">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-zinc-600 mb-6">{s.desc}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-200">
                  <span className="text-xl font-bold">від {s.price} грн</span>
                  <button 
                    onClick={() => addItem({ id: s.id, name: s.title, price: s.price, quantity: 1 })}
                    className="text-gold-600 font-bold text-sm hover:underline"
                  >
                    Додати в запис
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="prices" className="py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Наш прайс-лист</h2>
            <p className="text-zinc-500">Прозоре ціноутворення без прихованих платежів</p>
          </div>
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {[ 
              { name: 'Жіноча стрижка', price: 'від 700 грн' },
              { name: 'Чоловіча стрижка', price: 'від 500 грн' },
              { name: 'Фарбування коренів', price: 'від 1200 грн' },
              { name: 'Airtouch / Balayage', price: 'від 3500 грн' },
              { name: 'Кератинове випрямлення', price: 'від 2000 грн' },
              { name: 'Вечірня зачіска', price: 'від 1500 грн' }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center p-6 border-b border-zinc-100 hover:bg-zinc-50 transition">
                <span className="font-medium">{item.name}</span>
                <span className="font-bold text-gold-700">{item.price}</span>
              </div>
            ))}
            <div className="p-8 text-center bg-zinc-900">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="text-white font-bold flex items-center gap-2 mx-auto hover:text-gold-400"
              >
                Завантажити повний прайс PDF <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Популярні питання</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-zinc-200 rounded-xl">
                <summary className="list-none p-6 font-bold cursor-pointer flex justify-between items-center">
                  {faq.q}
                  <span className="transition group-open:rotate-180">▼</span>
                </summary>
                <div className="px-6 pb-6 text-zinc-600">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gold-600 rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-lg">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Готові до перетворення?</h2>
              <p className="text-xl text-gold-100 opacity-90">
                Запишіться прямо зараз і отримайте консультацію топ-стиліста безкоштовно!
              </p>
            </div>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="bg-white text-gold-600 px-10 py-6 rounded-full font-black text-xl shadow-2xl shadow-black/20 transform hover:scale-105 transition"
            >
              ЗАПИСАТИСЯ
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <Modal 
        open={isBookingOpen} 
        onOpenChange={setIsBookingOpen} 
        title="Онлайн запис"
      >
        <LeadForm onSuccess={() => setIsBookingOpen(false)} />
      </Modal>
    </div>
  );
}