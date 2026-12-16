import type { Metadata } from "next";
import { FavoritesList } from "@/components/favorites-list";

export const metadata: Metadata = {
  title: "Saved AI Tools",
  description: "Your saved AI tools, stored in this browser.",
};

export default function FavoritesPage() {
  return <FavoritesList />;
}
