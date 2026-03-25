'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';

const schema = z.object({
  name: z.string().min(2, 'Ім\'я надто коротке'),
  phone: z.string().regex(/^\+380\d{9}$/, 'Формат: +380XXXXXXXXX'),
  service: z.string().min(1, 'Оберіть послугу'),
});

type FormData = z.infer<typeof schema>;

export const LeadForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    console.log(data);
    setLoading(false);
    alert('Дякуємо! Ми зателефонуємо вам найближчим часом.');
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Ваше ім\'я</label>
        <input 
          {...register('name')} 
          placeholder="Олена" 
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Телефон</label>
        <input 
          {...register('phone')} 
          placeholder="+380991234567" 
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Послуга</label>
        <select 
          {...register('service')} 
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
        >
          <option value="">Оберіть послугу</option>
          <option value="haircut">Стрижка</option>
          <option value="coloring">Фарбування</option>
          <option value="care">Догляд</option>
        </select>
        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
      </div>
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-zinc-800 transition disabled:opacity-50"
      >
        {loading ? 'Надсилаємо...' : 'Записатися зі знижкою -20%'}
      </button>
    </form>
  );
};