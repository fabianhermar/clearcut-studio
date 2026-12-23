"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { resolveToolSlug, type ToolSlug } from "@/lib/tools-catalog";

import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { ToolsCatalogSection } from "@/components/landing/tools-catalog-section";
import { SampleImagesSection } from "@/components/landing/sample-images-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { OptimizerInfoSection } from "@/components/landing/optimizer-info-section";
import { AboutSection, CtaSection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { FaqSection } from "@/components/landing/faq-section";

function ToolWorkspaceLoader() {
  return (
    <div className="min-h-screen bg-background studio-grid flex items-center justify-center p-6">
      <div className="px-6 py-5 rounded-2xl bg-[#0c0e12] border border-[#242936] text-white flex flex-col items-center gap-3 shadow-xl">
        <div className="w-8 h-8 border-2 border-[#ff4d00] border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
          CLEARCUT // LOADING WORKSPACE...
        </span>
      </div>
    </div>
  );
}

// Lazy-load every studio workspace on demand so landing page visitors
// never download the JS bundles of all 9 tools upfront.
const BackgroundRemoverApp = dynamic(
  () => import("@/components/background-remover/background-remover-app"),
  { loading: ToolWorkspaceLoader }
);
const ImageOptimizerApp = dynamic(
  () => import("@/components/image-optimizer/image-optimizer-app"),
  { loading: ToolWorkspaceLoader }
);
const MockupGeneratorApp = dynamic(
  () => import("@/components/mockup-generator/mockup-generator-app"),
  { loading: ToolWorkspaceLoader }
);
const FaviconGeneratorApp = dynamic(
  () => import("@/components/favicon-generator/favicon-generator-app"),
  { loading: ToolWorkspaceLoader }
);
const AspectRatioFitterApp = dynamic(
  () => import("@/components/aspect-ratio-fitter/aspect-ratio-fitter-app"),
  { loading: ToolWorkspaceLoader }
);
const GradientExtractorApp = dynamic(
  () => import("@/components/gradient-extractor/gradient-extractor-app"),
  { loading: ToolWorkspaceLoader }
);
const ExifStripperApp = dynamic(
  () => import("@/components/exif-stripper/exif-stripper-app"),
  { loading: ToolWorkspaceLoader }
);
const BatchWatermarkerApp = dynamic(
  () => import("@/components/batch-watermarker/batch-watermarker-app"),
  { loading: ToolWorkspaceLoader }
);
const AiStreamerApp = dynamic(
  () => import("@/components/ai-streamer/ai-streamer-app"),
  { loading: ToolWorkspaceLoader }
);

// Native history keeps useSearchParams in sync without requesting the page from the server
function replaceUrl(url: string) {
  window.history.replaceState(null, "", url);
}

function ToolQuerySync({ onSync }: { onSync: (slug: ToolSlug | null) => void }) {
  const searchParams = useSearchParams();
  const resolved = resolveToolSlug(searchParams.get("tool"));

  useEffect(() => {
    onSync(resolved);
  }, [resolved, onSync]);

  return null;
}

export default function HomeClient({
  dict,
  lang,
}: {
  dict: any;
  lang: string;
}) {
  const pathname = usePathname();

  const [activeTool, setActiveTool] = useState<ToolSlug | null>(null);
  const [isUrlSynced, setIsUrlSynced] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [comparisonPos, setComparisonPos] = useState(50);

  const syncToolFromUrl = useCallback((slug: ToolSlug | null) => {
    setActiveTool(slug);
    setIsUrlSynced(true);
  }, []);

  // Reveal the page once the tool requested in the URL (if any) has replaced the landing
  useEffect(() => {
    if (isUrlSynced) delete document.documentElement.dataset.toolBoot;
  }, [isUrlSynced]);

  const openTool = useCallback(
    (slug: ToolSlug, demoImage?: string | null) => {
      setSelectedFile(null);
      setSelectedImage(demoImage !== undefined ? demoImage : null);
      setActiveTool(slug);
      replaceUrl(`${pathname}?tool=${slug}`);
      window.scrollTo(0, 0);
    },
    [pathname]
  );

  const openToolWithFile = useCallback(
    (slug: ToolSlug, file: File) => {
      const objectUrl = URL.createObjectURL(file);
      setSelectedFile(file);
      setSelectedImage(objectUrl);
      setActiveTool(slug);
      replaceUrl(`${pathname}?tool=${slug}`);
      window.scrollTo(0, 0);
    },
    [pathname]
  );

  const handleSelectDemo = useCallback(
    (src: string) => openTool("background-remover", src),
    [openTool]
  );

  const handleClose = useCallback(() => {
    if (selectedImage && selectedImage.startsWith("blob:")) {
      URL.revokeObjectURL(selectedImage);
    }
    setActiveTool(null);
    setSelectedImage(null);
    setSelectedFile(null);
    replaceUrl(pathname);
  }, [pathname, selectedImage]);

  const renderActiveTool = () => {
    const common = { onClose: handleClose, dict, lang };

    switch (activeTool) {
      case "background-remover":
        return <BackgroundRemoverApp initialImage={selectedImage || undefined} {...common} />;
      case "image-optimizer":
        return <ImageOptimizerApp initialFile={selectedFile} {...common} />;
      case "mockup-generator":
        return <MockupGeneratorApp {...common} />;
      case "favicon-generator":
        return <FaviconGeneratorApp initialImage={selectedImage} {...common} />;
      case "aspect-ratio-fitter":
        return <AspectRatioFitterApp initialImage={selectedImage} {...common} />;
      case "gradient-extractor":
        return <GradientExtractorApp initialImage={selectedImage} {...common} />;
      case "exif-stripper":
        return <ExifStripperApp initialFile={selectedFile} {...common} />;
      case "batch-watermarker":
        return <BatchWatermarkerApp {...common} />;
      case "ai-image-streamer":
        return <AiStreamerApp {...common} />;
      default:
        return null;
    }
  };

  const activeWorkspace = renderActiveTool();

  return (
    <>
      <Suspense fallback={null}>
        <ToolQuerySync onSync={syncToolFromUrl} />
      </Suspense>

      {activeWorkspace ?? (
        <div className="landing-root min-h-screen bg-background flex flex-col overflow-x-hidden">
          <Header
            onSelectTool={(slug) => openTool(slug, null)}
            onStartBackgroundRemover={() => openTool("background-remover", null)}
            onStartOptimizer={() => openTool("image-optimizer", null)}
            onStartMockupGenerator={() => openTool("mockup-generator", null)}
            onStartFaviconGenerator={() => openTool("favicon-generator", null)}
            onStartAspectRatioFitter={() => openTool("aspect-ratio-fitter", null)}
            onStartGradientExtractor={() => openTool("gradient-extractor", null)}
            onStartExifStripper={() => openTool("exif-stripper", null)}
            onStartBatchWatermarker={() => openTool("batch-watermarker", null)}
            dict={dict}
            lang={lang}
          />
          <main id="main-content" className="flex-1">
            <HeroSection
              onStartApp={() => openTool("background-remover", null)}
              onStartOptimizer={() => openTool("image-optimizer", null)}
              onStartMockupGenerator={() => openTool("mockup-generator", null)}
              onSelectTool={(slug) => openTool(slug, null)}
              onLaunchToolWithFile={openToolWithFile}
              onSelectDemo={handleSelectDemo}
              comparisonPos={comparisonPos}
              setComparisonPos={setComparisonPos}
              dict={dict}
              lang={lang}
            />
            <ToolsCatalogSection
              lang={lang}
              onSelectTool={(slug) => openTool(slug, null)}
            />
            <SampleImagesSection
              onSelectDemo={handleSelectDemo}
              dict={dict}
              lang={lang}
            />
            <HowItWorksSection dict={dict} lang={lang} />
            <OptimizerInfoSection dict={dict} />
            <TestimonialsSection dict={dict} lang={lang} />
            <AboutSection dict={dict} lang={lang} />
            <FaqSection dict={dict} lang={lang} />
            <CtaSection
              onStartApp={() => openTool("background-remover", null)}
              onStartOptimizer={() => openTool("image-optimizer", null)}
              dict={dict}
              lang={lang}
            />
          </main>
          <Footer dict={dict} lang={lang} />
        </div>
      )}
    </>
  );
}
