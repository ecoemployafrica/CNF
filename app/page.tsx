import { Hero } from "@/components/home/hero";
import { CoverageMap } from "@/components/home/coverage-map";
import {
  AboutSnippet,
  CtaBand,
  Endorsements,
  GalleryPreview,
  InitiativesGrid,
  Partners,
  VideoSection,
  YagaHighlight,
} from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSnippet />
      <Partners />
      <InitiativesGrid />
      <VideoSection />
      <CoverageMap />
      <GalleryPreview />
      <YagaHighlight />
      <Endorsements />
      <CtaBand />
    </>
  );
}
