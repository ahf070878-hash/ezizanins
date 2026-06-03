import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ClientsTicker } from "@/components/ClientsTicker";
import { CustomCursor } from "@/components/CustomCursor";
import { ThemeControlPanel } from "@/components/ThemeControlPanel";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-[var(--accent-primary)] selection:text-black">
      <CustomCursor />
      <ThemeControlPanel />

      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <ClientsTicker />

      <footer className="py-8 text-center text-gray-500 text-sm border-t border-[rgba(255,255,255,0.05)]">
        <p>&copy; {new Date().getFullYear()} Ezizanins. All rights reserved.</p>
      </footer>
    </main>
  );
}
