import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComponentPage } from "@/components/docs/component-page";
import { componentBySlug, components } from "@/content/manifest";

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = componentBySlug.get(slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.description };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = componentBySlug.get(slug);
  if (!entry) notFound();
  return <ComponentPage entry={entry} />;
}
