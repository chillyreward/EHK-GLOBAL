// The About page shows a "Leadership" section only when this is filled in.
// Add a real name, role and short biography (and optionally a portrait file
// in public/images, for example "founder.jpg") once your dad has approved them.
// Nothing about the founder is invented here.

export type Founder = {
  name: string;
  role: string;
  bio: string[]; // one string per paragraph
  photo?: { src: string; width: number; height: number; alt: string };
};

export const founder: Founder | null = null;
