import { HeroSection } from "@/app/components/modules/HeroSection";
import { NoticeBoard } from "@/app/components/modules/NoticeBoard";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NoticeBoard limit={6} />
      {/* Add more sections here: TeacherGrid, ResultsPreview, Gallery, etc. */}
    </>
  );
}
