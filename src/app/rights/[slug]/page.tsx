import { notFound } from "next/navigation";
import { ComparisonTable } from "@/components/sections";
import { HudMemoNotice } from "@/components/sections/HudMemoNotice";
import { RIGHTS_SOURCES } from "@/data/silos/legal-sources";
import { SiloClusterPage } from "@/components/templates/SiloClusterPage";
import { ESA_VS_SERVICE_COMPARISON, RIGHTS_REVIEWER } from "@/data/silos/rights";
import {
  RIGHTS_CLUSTER_SLUGS,
  getClusterRelated,
  getRightsCluster,
} from "@/data/silos/rights-clusters";
import { getRightsClusterHeroBackground } from "@/data/page-heroes";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return RIGHTS_CLUSTER_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const cluster = getRightsCluster(slug);
  if (!cluster) return {};
  return pageMetadata(`/rights/${slug}/`);
}

export default async function RightsClusterPage({ params }: PageProps) {
  const { slug } = await params;
  const cluster = getRightsCluster(slug);
  if (!cluster) notFound();

  const sectionExtras =
    cluster.showComparison && cluster.sections.some((s) => s.id === "comparison")
      ? {
          comparison: (
            <ComparisonTable
              columns={ESA_VS_SERVICE_COMPARISON.columns}
              rows={ESA_VS_SERVICE_COMPARISON.rows}
              caption={ESA_VS_SERVICE_COMPARISON.caption}
            />
          ),
        }
      : undefined;

  return (
    <SiloClusterPage
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Texas ESA Laws & Housing Rights", href: "/rights/" },
        { label: cluster.heroTitle },
      ]}
      heroEyebrow="ESA Letter Texas · Housing Rights"
      heroTitle={cluster.heroTitle}
      heroSubhead={cluster.heroSubhead}
      heroSecondaryLabel="Back to rights overview"
      heroSecondaryHref="/rights/"
      quickAnswer={cluster.quickAnswer}
      sources={RIGHTS_SOURCES[cluster.slug]}
      toc={cluster.toc}
      tocImage={cluster.tocImage}
      related={getClusterRelated(cluster.relatedSlugs)}
      author={RIGHTS_REVIEWER}
      notice={<HudMemoNotice />}
      sections={cluster.sections}
      sectionExtras={sectionExtras}
      legalCallout={cluster.legalCallout}
      faqs={cluster.faqs}
      heroBackgroundImage={getRightsClusterHeroBackground(slug)}
    />
  );
}
