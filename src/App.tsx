import { SceneProvider } from './context/SceneContext';
import { AdaptiveBackdrop } from './components/scene/AdaptiveBackdrop';
import { ViewfinderHUD } from './components/ui/ViewfinderHUD';
import { HeroSection } from './components/ui/HeroSection';
import { ExperienceSection } from './components/ui/ExperienceSection';
import { ProjectBentoGrid } from './components/ui/ProjectBentoGrid';
import { ProfileExperienceSection } from './components/ui/ProfileExperienceSection';
import { ContactFooter } from './components/ui/ContactFooter';

export function App() {
  return (
    <SceneProvider>
      <div className="relative min-h-screen bg-[#0b0d0c]">
        {/* Adaptive 3D Interactive Desk (Desktop) / Static Retina Hero Desk (Mobile) */}
        <AdaptiveBackdrop />

        {/* Subtle desktop vignette for contrast over 3D scene */}
        <div
          className="hidden lg:block pointer-events-none fixed inset-0 z-[1] bg-gradient-to-t from-[#0b0d0c]/80 via-transparent to-[#0b0d0c]/45"
          aria-hidden="true"
        />

        {/* Minimalist Top Viewfinder HUD */}
        <ViewfinderHUD />

        {/* Scrollable Foreground Overlay */}
        <main className="relative z-10 pointer-events-none">
          <HeroSection />

          <ExperienceSection />

          <ProjectBentoGrid />

          <ProfileExperienceSection />

          <ContactFooter />
        </main>
      </div>
    </SceneProvider>
  );
}

export default App;
