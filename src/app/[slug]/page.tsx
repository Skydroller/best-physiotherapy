import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPageView from "@/components/ContentPageView";
import { getContentPage, getContentPageSlugs } from "@/lib/content-pages";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getContentPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      images: [{ url: page.banner.image }],
    },
  };
}

export default async function DynamicContentPage({ params }: Props) {
  const { slug } = await params;
  const page = getContentPage(slug);
  if (!page) notFound();

  return <ContentPageView page={page} />;
}

export const dynamicParams = false;
