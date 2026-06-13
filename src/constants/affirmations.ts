import { Affirmation } from '../types';

export const affirmations: Affirmation[] = [
  {
    id: '1',
    text: "I am capable of achieving anything I set my mind to.",
    category: "Empowerment",
    author: "Bytestudio",
  },
  {
    id: '2',
    text: "Today, I choose to be happy and grateful for all I have.",
    category: "Gratitude",
    author: "Bytestudio",
  },
  {
    id: '3',
    text: "I trust my intuition and make decisions with confidence.",
    category: "Confidence",
    author: "Bytestudio",
  },
  {
    id: '4',
    text: "Every challenge is an opportunity for growth.",
    category: "Growth",
    author: "Bytestudio",
  },
  {
    id: '5',
    text: "I radiate positive energy and attract abundance.",
    category: "Positivity",
    author: "Bytestudio",
  },
  {
    id: '6',
    text: "My mind is calm, and my heart is at peace.",
    category: "Peace",
    author: "Bytestudio",
  },
  {
    id: '7',
    text: "I deserve love, respect, and happiness.",
    category: "Self-Love",
    author: "Bytestudio",
  },
  {
    id: '8',
    text: "I am strong, resilient, and capable.",
    category: "Strength",
    author: "Bytestudio",
  },
  {
    id: '9',
    text: "Every day brings new opportunities for success.",
    category: "Success",
    author: "Bytestudio",
  },
  {
    id: '10',
    text: "I am enough, just as I am.",
    category: "Self-Acceptance",
    author: "Bytestudio",
  },
  {
    id: '11',
    text: "I attract positive relationships into my life.",
    category: "Relationships",
    author: "Bytestudio",
  },
  {
    id: '12',
    text: "My potential is limitless.",
    category: "Potential",
    author: "Bytestudio",
  },
  {
    id: '13',
    text: "I forgive myself and others, freeing my heart.",
    category: "Forgiveness",
    author: "Bytestudio",
  },
  {
    id: '14',
    text: "I am in perfect health and harmony.",
    category: "Health",
    author: "Bytestudio",
  },
  {
    id: '15',
    text: "I create my own reality with positive thoughts.",
    category: "Manifestation",
    author: "Bytestudio",
  },
];

export const categories: string[] = [
  "All",
  "Empowerment",
  "Gratitude",
  "Confidence",
  "Growth",
  "Positivity",
  "Peace",
  "Self-Love",
  "Strength",
  "Success",
  "Self-Acceptance",
  "Relationships",
  "Potential",
  "Forgiveness",
  "Health",
  "Manifestation",
];

export const getRandomAffirmation = (): Affirmation => {
  const randomIndex = Math.floor(Math.random() * affirmations.length);
  return affirmations[randomIndex];
};

export const getAffirmationsByCategory = (category: string): Affirmation[] => {
  if (category === "All") return affirmations;
  return affirmations.filter(a => a.category === category);
};