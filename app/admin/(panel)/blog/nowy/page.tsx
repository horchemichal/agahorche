import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getBlogCategoriesRepository } from "@/lib/database/repositories/blog-categories-repository";
import { BLOG_CATEGORIES } from "@/data/blog/categories";
import { PanelHeader } from "@/components/admin/panel-states";
import { PostForm } from "../post-form";

export const metadata: Metadata = {
  title: "Nowy artykuł — Aga Admin",
  robots: { index: false, follow: false },
};

export default async function NewPostPage() {
  await requireAdmin();
  const zBazy = await getBlogCategoriesRepository().list();
  // Pusta tabela blog_categories: bez tej listy formularz nie ma kategorii i kazdy zapis wpisu odpada.
  const categories = zBazy.length > 0 ? zBazy : BLOG_CATEGORIES;
  return (
    <>
      <PanelHeader title="Nowy artykuł" />
      <PostForm categories={categories} />
    </>
  );
}
