import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { libPages, libSlug } from "@/content/library/pages";
import { LibraryPage } from "@/components/lib-page";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string[] }> };
const find = (slug: string[]) => libPages.find((p) => libSlug(p).join("/") === slug.join("/"));

export function generateStaticParams() {
  return libPages.map((p) => ({ slug: libSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: { absolute: p.metaTitle }, description: p.metaDescription, alternates: { canonical: p.path } } : {};
}

export default async function Page({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  return <LibraryPage p={p} />;
}
