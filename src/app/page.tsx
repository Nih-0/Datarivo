import { Hero } from "@/components/home/Hero";
import {
  LogoMarquee, StatsSection, ProcessPinned, SolutionsBento, IcpEstimator, IndustriesGrid, CompareTeaser, Testimonials, FinalCta,
} from "@/components/home/Sections";
import { LatestPosts } from "@/components/blog/LatestPosts";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <SolutionsBento />
      <StatsSection />
      <ProcessPinned />
      <IcpEstimator />
      <IndustriesGrid />
      <CompareTeaser />
      <Testimonials />
      <LatestPosts />
      <FinalCta />
    </>
  );
}
