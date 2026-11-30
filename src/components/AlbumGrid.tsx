import type { Album } from "@/lib/types";
import { AlbumCard } from "./AlbumCard";

export function AlbumGrid({ albums }: { albums: Album[] }) {
  return (
    <ul className="album-grid">
      {albums.map((album) => (
        <li key={album.id}>
          <AlbumCard album={album} />
        </li>
      ))}
    </ul>
  );
}
