import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { VideoSection } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and videos from CorpNation Foundation cleanups, recycling, school clubs, tree planting and events.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our work, in pictures"
        description="Cleanups, collection points, classrooms and celebrations. Browse moments from the 4R+ Climate Project and watch our documentary below."
      />
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <GalleryGrid />
      </section>
      <VideoSection />
    </>
  );
}
