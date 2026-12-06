import { lazy, Suspense, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Project } from './types/portfolio';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import { NavigationBar } from './components/navigation/NavigationBar';
import { HeroSection } from './components/hero/HeroSection';
import { WelcomeAnimation } from './components/hero/WelcomeAnimation';
import { EditorialProfile } from './components/profile/EditorialProfile';
import { ProjectShowcase } from './components/projects/ProjectShowcase';
import { TechGrid } from './components/tech/TechGrid';
import { GithubActivitySection } from './components/activity/GithubActivitySection';
import { JourneyTimeline } from './components/journey/JourneyTimeline';
import { ContactSection } from './components/contact/ContactSection';
const ProjectCaseStudyModal = lazy(() =>
  import('./components/projects/ProjectCaseStudyModal').then((module) => ({ default: module.ProjectCaseStudyModal }))
);

export function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  useLenisSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#E6F4FF] selection:bg-[#38BDF8] selection:text-[#0B1120]">
        {showWelcome && <WelcomeAnimation onComplete={() => setShowWelcome(false)} />}

        <NavigationBar />

        <main className="relative">
          <HeroSection />
          <EditorialProfile />
          <ProjectShowcase onOpenProject={setActiveModalProject} />
          <TechGrid onOpenProject={setActiveModalProject} />
          <GithubActivitySection />
          <JourneyTimeline />
          <ContactSection />
        </main>

        {activeModalProject && (
          <Suspense fallback={null}>
            <ProjectCaseStudyModal
              project={activeModalProject}
              isOpen
              onClose={() => setActiveModalProject(null)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
