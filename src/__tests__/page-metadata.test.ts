import { describe, expect, it } from "vitest";
import { buildPublicPageMetadata, hasCatalogFilters } from "../domain/page-metadata";

describe("SEO público do catálogo", () => {
  it("mantém a rota limpa indexável e identifica filtros e paginação", () => {
    expect(hasCatalogFilters({})).toBe(false);
    expect(hasCatalogFilters({ q: "", utm_campaign: "teste" })).toBe(false);
    for (const key of ["q", "categoria", "uso", "sort", "minPrice", "maxPrice", "page"]) {
      expect(hasCatalogFilters({ [key]: "valor" })).toBe(true);
    }
    expect(hasCatalogFilters({ categoria: ["", "essencias-aromaticas"] })).toBe(true);
  });

  it("alinha título, canonical, compartilhamento e noindex sem duplicar a marca", () => {
    const meta = buildPublicPageMetadata({
      title: "Contato em Suzano | Loja Artes em Aroma",
      description: "Localização e atendimento.",
      path: "/contato",
      index: false,
    });
    expect(meta.title).toEqual({ absolute: "Contato em Suzano | Artes em Aroma" });
    expect(meta.alternates?.canonical).toBe("https://artesemaroma.konnexy.com.br/contato");
    expect(meta.openGraph).toMatchObject({
      url: "https://artesemaroma.konnexy.com.br/contato",
      title: "Contato em Suzano | Artes em Aroma",
      images: [{ url: "/images/logo-artes-em-aroma.jpg" }],
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
  });
});
