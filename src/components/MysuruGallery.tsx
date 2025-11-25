import React from 'react';
import { motion } from 'framer-motion';

const items = [
  {
    title: 'Chamundi Hills Sunrise',
    image: '/images/mysuru/chamundi-hills.jpg',
    text: 'Watch the city slowly light up from the steps of Chamundi Betta as bells ring from nearby temples.',
    href: '/destinations/mysuru/chamundi-betta',
  },
  {
    title: 'Illuminated Mysore Palace',
    image: '/images/mysuru/mysore-palace.jpg',
    text: 'On special evenings and during Dasara, over 90,000 bulbs outline the palace, turning it into a golden silhouette.',
    href: '/destinations/mysuru/mysore-palace',
  },
  {
    title: 'Brindavan Gardens Fountain Show',
    image: '/images/mysuru/brindavan-gardens.jpg',
    text: 'Coloured lights and music bring the fountains to life, making Brindavan a classic Mysuru evening spot.',
    href: '/destinations/mysuru/brindavan-gardens',
  },
];

export default function MysuruGallery() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
      <h2 className="mb-4 text-lg font-semibold text-slate-50">Mysuru in Motion</h2>
      <p className="mb-6 max-w-2xl text-sm text-slate-300">
        Glide through a few moments from Mysuru - from hilltop views to palace lights and fountain nights. Hover or tap
        on the cards to feel the subtle motion.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-emerald-400/80 hover:bg-slate-900/90 transition"
          >
            <motion.article
              className="overflow-hidden"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            >
              <motion.img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-cover"
                layoutId={item.image}
              />
              <div className="space-y-1 p-4 text-sm">
                <h3 className="font-semibold text-slate-50">{item.title}</h3>
                <p className="text-xs text-slate-300">{item.text}</p>
              </div>
            </motion.article>
          </a>
        ))}
      </div>
    </section>
  );
}
