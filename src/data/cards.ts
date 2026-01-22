import type { Card } from '@/types';

export const cardImages: Card[] = [
  { id: 1, src: '/images/cloud.jpg', alt: 'Cloud' },
  { id: 2, src: '/images/egg.jpg', alt: 'Egg' },
  { id: 3, src: '/images/flower.jpg', alt: 'Flower' },
  { id: 4, src: '/images/heard.jpg', alt: 'Heard' },
  { id: 5, src: '/images/mushroom.jpg', alt: 'Mushroom' },
  { id: 6, src: '/images/rainbow.jpg', alt: 'Rainbow' },
  { id: 7, src: '/images/sun.jpg', alt: 'Sun' },
  { id: 8, src: '/images/unicorn.jpg', alt: 'Unicorn' },
];

export const getCards = (): Card[] => {
  const doubled = [...cardImages, ...cardImages];
  return doubled.sort(() => Math.random() - 0.5);
};
