import './globals.css';
import type { Metadata } from 'next';
import { salonSchema } from '../lib/schema';

export const metadata: Metadata = {
  title: 'Найкраща Перукарня Київ | Професійні Стрижки та Фарбування',
  description: 'Шукаєте перукарню в Києві? Елітні стрижки, складне фарбування Airtouch, кератин та догляд за волоссям. Запишіться онлайн зі знижкою 20% на перший візит!',
  keywords: 'перукарня київ, салон краси київ, стрижка київ, фарбування волосся київ, airtouch київ, жіноча стрижка, чоловіча стрижка',
  openGraph: {
    title: 'Elite Hair Kyiv - Професійний догляд за вашим волоссям',
    description: 'Ми створюємо стиль, який надихає. Кращі майстри Києва, преміум матеріали та затишна атмосфера.',
    url: 'https://elitehair.kyiv.ua',
    siteName: 'Elite Hair Kyiv',
    locale: 'uk_UA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonSchema) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}