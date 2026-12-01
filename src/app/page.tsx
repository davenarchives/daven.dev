import { Navbar } from "@/components/Navbar";
import { ProfileSidebar } from "@/components/ProfileSidebar";
import { Intro } from "@/components/Intro";
import { Experience } from "@/components/Experience";
import { Tools } from "@/components/Tools";
import { Projects } from "@/components/Projects";
import { GitHubContributions } from "@/components/GitHubContributions";
import { Footer } from "@/components/Footer";
import { SectionNav } from "@/components/SectionNav";
import { SectionWrapper } from "@/components/SectionWrapper";

export default function Home() {
  return (
    <>
      <Navbar />
      <SectionNav />
      <main className="flex-grow pt-[80px] min-h-screen overflow-x-clip">
        <div className="px-4 sm:px-6 lg:px-8 flex flex-col">
          <section
            id="hero"
            className="min-h-[calc(100svh-80px)] py-10 sm:py-14 lg:py-12 flex items-center justify-center"
          >
            <SectionWrapper>
              <div className="max-w-[1040px] mx-auto w-full flex flex-col lg:grid lg:grid-cols-[260px_minmax(0,620px)] items-center justify-center gap-8 lg:gap-14">
                <div className="flex justify-center relative w-full">
                  <ProfileSidebar />
                </div>
                <div className="w-full max-w-[620px] flex justify-center lg:justify-start">
                  <Intro />
                </div>
              </div>
            </SectionWrapper>
          </section>

          <section
            id="experience"
            className="scroll-mt-16 py-16 sm:py-20 lg:py-28 flex items-start justify-center"
          >
            <SectionWrapper>
              <Experience />
            </SectionWrapper>
          </section>
        </div>

        <section
          id="tools-section"
          className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 flex items-start justify-center"
        >
          <SectionWrapper>
            <div className="max-w-[1024px] mx-auto w-full">
              <Tools />
            </div>
          </SectionWrapper>
        </section>

        <section
          id="projects"
          className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 flex items-start justify-center"
        >
          <SectionWrapper>
            <div className="w-full">
              <Projects />
            </div>
          </SectionWrapper>
        </section>

        <section
          id="contributions"
          className="scroll-mt-16 px-4 sm:px-6 lg:px-8 pt-2 pb-16 sm:pb-20 lg:pb-24 flex items-start justify-center"
        >
          <SectionWrapper>
            <GitHubContributions />
          </SectionWrapper>
        </section>
      </main>
      <Footer />
    </>
  );
}
