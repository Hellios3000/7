'use client';
import { useCart } from '../store/useCart';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';

export const CartDrawer = () => {
  const { items, isDrawerOpen, toggleDrawer, removeItem, clearCart } = useCart();
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={toggleDrawer} />
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col transform transition-transform duration-500">
        <div className="p-6 border-b flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-2 font-bold">
            <ShoppingBag size={20} />
            <span>Ваш запис</span>
          </div>
          <button onClick={toggleDrawer} className="p-2 hover:bg-zinc-200 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-zinc-400">Ви ще не обрали жодної послуги</p>
              <button onClick={toggleDrawer} className="mt-4 text-gold-600 font-bold underline">Перейти до послуг</button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-zinc-500">Кількість: {item.quantity}</p>
                    <p className="font-bold mt-1">{item.price} грн</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-zinc-400 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-zinc-50">
            <div className="flex justify-between items-center mb-6 text-xl font-bold">
              <span>Всього:</span>
              <span>{total} грн</span>
            </div>
            <button className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-zinc-800 mb-2">
              Оформити запис
            </button>
            <button onClick={clearCart} className="w-full text-zinc-400 text-sm py-2 hover:text-red-500 transition">
              Очистити кошик
            </button>
          </div>
        )}
      </div>
    </div>
  );
};