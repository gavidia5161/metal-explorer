import { getCatalog } from "@/lib/catalog";
import { ExploreClient } from "./ExploreClient";

// Componente de servidor: obtiene la lista y se la pasa al componente de cliente.
export async function ExploreLoader() {
  const catalog = await getCatalog();
  return <ExploreClient catalog={catalog} />;
}
