import { NextResponse, type NextRequest } from "next/server";
import { searchAlbums } from "@/lib/itunes";

// GET /api/albums/search?term=black+sabbath
// Hace de intermediario entre nuestra web y la API de Apple.
export async function GET(request: NextRequest) {
  const term = request.nextUrl.searchParams.get("term")?.trim() ?? "";

  if (term.length < 3 || term.length > 80) {
    return NextResponse.json(
      { error: "Escribe entre 3 y 80 caracteres para buscar." },
      { status: 400 },
    );
  }

  try {
    const albums = await searchAlbums(term, 12);
    return NextResponse.json({ albums });
  } catch {
    return NextResponse.json(
      { error: "No pudimos consultar a Apple en este momento. Intenta de nuevo en unos segundos." },
      { status: 502 },
    );
  }
}
