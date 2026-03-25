import { Instagram, Facebook, Phone, MapPin, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">ELITE HAIR</h3>
          <p className="text-zinc-400 text-sm">
            Професійний салон краси в самому центрі Києва. Створюємо досконалі образи з 2015 року.
          </p>
          <div className="flex gap-4">
            <Instagram className="hover:text-gold-500 cursor-pointer" />
            <Facebook className="hover:text-gold-500 cursor-pointer" />
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold uppercase text-xs tracking-widest text-gold-500">Контакти</h4>
          <ul className="space-y-3 text-zinc-300">
            <li className="flex items-center gap-2"><Phone size={16} /> +38 (044) 123-45-67</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> вул. Хрещатик, 1, Київ</li>
            <li className="flex items-center gap-2"><Clock size={16} /> Щодня: 10:00 - 21:00</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold uppercase text-xs tracking-widest text-gold-500">Послуги</h4>
          <ul className="space-y-2 text-zinc-300 text-sm">
            <li>Жіночі стрижки</li>
            <li>Складне фарбування</li>
            <li>Відновлення волосся</li>
            <li>Чоловічий зал</li>
            <li>Укладки та зачіски</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold uppercase text-xs tracking-widest text-gold-500">Розсилка</h4>
          <p className="text-sm text-zinc-400">Отримуйте акції та новини першими.</p>
          <div className="flex">
            <input className="bg-zinc-900 border-none p-2 rounded-l-md w-full outline-none" placeholder="Email" />
            <button className="bg-gold-600 px-4 py-2 rounded-r-md">OK</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-xs">
        © 2024 Elite Hair Kyiv. Усі права захищені. Перукарня №1 у Києві.
      </div>
    </footer>
  );
};