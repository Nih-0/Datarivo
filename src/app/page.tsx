import { Hero } from "@/components/home/Hero";
import {
  LogoMarquee, StatsSection, ProcessPinned, SolutionsBento, IcpEstimator, IndustriesGrid, CompareTeaser, Testimonials, FinalCta,
} from "@/components/home/Sections";
import { UseCaseTabs, DataRecord, TrustBand, Integrations, FreeToolsTeaser } from "@/components/home/ProSections";
import { LatestPosts } from "@/components/blog/LatestPosts";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <UseCaseTabs />
      <StatsSection />
      <SolutionsBento />
      <DataRecord />
      <TrustBand />
      <ProcessPinned />
      <IcpEstimator />
      <FreeToolsTeaser />
      <Integrations />
      <Testimonials />
      <IndustriesGrid />
      <CompareTeaser />
      <LatestPosts />
      <FinalCta />
    </>
  );
}
