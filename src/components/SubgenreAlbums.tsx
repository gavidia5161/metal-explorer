import type { SubgenreSlug } from "@/data/subgenres";
import { getCatalog } from "@/lib/catalog";
import { AlbumGrid } from "./AlbumGrid";

export async function SubgenreAlbums({ slug }: { slug: SubgenreSlug }) {
  const albums = await getCatalog({ subgenre: slug });
  return <AlbumGrid albums={albums} />;
}
