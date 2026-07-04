import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { CategoryGrid } from "@/components/sections/CategoryGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CategoryGrid />
    </>
  );
}