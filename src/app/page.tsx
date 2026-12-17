import { Hero } from '@/components/Hero';
import { Widgets } from '@/components/Widgets';
import { Chapters } from '@/components/Chapters';
import { Finder } from '@/components/Finder';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Widgets />
      <Chapters />
      <Finder />
      <Skills />
      <Contact />
    </>
  );
}
