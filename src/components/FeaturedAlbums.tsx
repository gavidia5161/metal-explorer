import { getCatalog } from "@/lib/catalog";
import { AlbumGrid } from "./AlbumGrid";

export async function FeaturedAlbums() {
  const albums = await getCatalog({ featured: true });
  return <AlbumGrid albums={albums} />;
}
