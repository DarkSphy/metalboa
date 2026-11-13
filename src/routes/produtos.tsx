import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import photos from "@/assets/product-photos.json";

export const Route = createFileRoute("/produtos")({
  head: () => ({ meta: [{ title: "Catálogo de produtos | Metalboa" }] }),
  component: ProductsPage,
});

const productPhotos: Record<string, string[]> = photos;

type CatalogProduct = { name: string; slug: string };

const catalogs: Partial<Record<"atacado" | "varejo" | "cozinhas", CatalogProduct[]>> = {
  atacado: [
    { name: "Pasteleira", slug: "pasteleira" },
    { name: "Forma de Gelo", slug: "forma-de-gelo" },
    { name: "Estufas", slug: "estufas" },
    { name: "Estantes inox", slug: "estantes-inox" },
    { name: "Estantes aço galvanizado", slug: "estantes-aco-galvanizado" },
    { name: "Carrinho de Hot Dog e Churrasco", slug: "carrinho-de-hot-dog-e-churrasco" },
    { name: "Carrinho de Hot Dog", slug: "carrinho-de-hot-dog" },
    { name: "Carrinho de Churrasco", slug: "carrinho-de-churrasco" },
    { name: "Carro água de coco", slug: "carro-agua-de-coco" },
    { name: "Forno Elétrico", slug: "forno-eletrico" },
    { name: "Torre Gela Coco", slug: "torre-gela-coco" },
    { name: "Carro de pipoca", slug: "carro-de-pipoca" },
    { name: "Carro para transporte", slug: "carro-para-transporte" },
  ],
  varejo: [
    { name: "Escorredor de Fritura", slug: "escorredor-de-fritura" },
    { name: "Bancadas Inox", slug: "bancadas-inox" },
    { name: "Colher Inox Para Caldeirão", slug: "colher-inox-para-caldeirao" },
    { name: "Telas de alumínio", slug: "telas-de-aluminio" },
    { name: "Taboleiros", slug: "taboleiros" },
    { name: "Aquecedor de marmitas veicular", slug: "aquecedor-de-marmitas-veicular" },
  ],
  cozinhas: Array.from({ length: 26 }, (_, index) => {
    const number = String(26 - index).padStart(2, "0");
    return { name: `Layout Cozinha ${number}`, slug: `layout-cozinha-${number}` };
  }),
};

const heaterPhotos = [
  { label: "Vista em perspectiva", size: 1024 },
  { label: "Painel frontal", size: 640 },
  { label: "Abertura da porta", size: 640 },
  { label: "Interior do aquecedor", size: 640 },
  { label: "Vista superior com a porta aberta", size: 640 },
  { label: "Grade interna", size: 640 },
];

function HeaterBanner() {
  const [selected, setSelected] = useState(0);
  const photo = heaterPhotos[selected];

  return (
    <section aria-labelledby="heater-title" className="relative border-b border-rule bg-paper">
      <div className="mx-auto grid max-w-[1600px] items-stretch lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:py-16">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-primary">
            Aquecedor veicular Metalboa
          </p>
          <h2 id="heater-title" className="serif max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
            Refeição quente para quem trabalha em campo.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            Compacto e com temperatura controlada por termostato, o aquecedor de marmitas
            da Metalboa foi projetado para instalar no veículo sem cortes nem adaptações.
          </p>
          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-rule pt-5">
            <div>
              <dt className="text-xs text-ink-soft">Capacidade</dt>
              <dd className="font-semibold">4 ou 6 marmitas</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-soft">Alimentação</dt>
              <dd className="font-semibold">Bateria do veículo</dd>
            </div>
          </dl>
          <a
            href="#aquecedor-de-marmitas-veicular"
            className="mt-8 inline-flex w-fit items-center gap-3 bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            Ver modelos e pedir cotação <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="flex min-w-0 flex-col justify-center border-t border-rule bg-white px-6 py-6 sm:px-10 lg:border-l lg:border-t-0">
          <figure>
            <div className="flex aspect-[5/4] max-h-[28rem] items-center justify-center overflow-hidden">
              <img
                src={`/aquecedor/${selected + 1}.webp`}
                width={photo.size}
                height={photo.size}
                alt={photo.label}
                fetchPriority={selected === 0 ? "high" : "auto"}
                className="h-[125%] w-full object-contain"
              />
            </div>
            <figcaption aria-live="polite" className="mt-2 text-center text-xs text-ink-soft">
              {photo.label}
            </figcaption>
          </figure>
          <div role="group" aria-label="Fotos do aquecedor" className="mx-auto mt-4 grid w-full max-w-md grid-cols-6 gap-1.5 sm:gap-3">
            {heaterPhotos.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className="aspect-square min-w-0 border border-rule bg-white hover:border-primary aria-pressed:border-primary aria-pressed:ring-1 aria-pressed:ring-primary"
              >
                <img src={`/aquecedor/${index + 1}.webp`} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const categories = { atacado: "Atacado", varejo: "Varejo", cozinhas: "Cozinhas industriais" };
const products = (Object.keys(categories) as (keyof typeof categories)[]).flatMap(
  (category) => (catalogs[category] ?? []).map((product) => ({ ...product, category })),
);
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");

function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todos");
  const [capacity, setCapacity] = useState("4");
  const filtered = products.filter(
    (product) => (category === "todos" || product.category === category)
      && normalize(product.name).includes(normalize(query.trim())),
  );

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-rule bg-white">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12">
          <Link to="/" aria-label="Metalboa"><img src="/metalboa-logo.png" alt="Metalboa" width={240} height={42} className="h-auto w-48 xl:w-60" /></Link>
          <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link to="/" className="hover:text-brand">Projetos sob medida</Link>
            <Link to="/produtos" aria-current="page" className="border-b-2 border-brand py-2 text-brand">Catálogo de produtos</Link>
          </nav>
        </div>
      </header>
      <HeaterBanner />
      <section className="mx-auto max-w-[1600px] px-6 py-12 md:px-12">
        <h1 className="serif text-4xl md:text-5xl">Catálogo de produtos</h1>
        <div className="my-6 flex flex-wrap items-end gap-4 border-b border-rule pb-6">
          <label className="grid min-w-0 flex-1 basis-56 gap-2 text-sm font-semibold">
            Buscar produto
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: bancada inox" className="w-full border border-rule bg-white px-4 py-3" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Categoria
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="border border-rule bg-white px-4 py-3">
              <option value="todos">Todas as categorias</option>
              {Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => { setQuery(""); setCategory("todos"); }} className="px-2 py-3 text-sm font-semibold text-brand">Limpar filtros</button>
        </div>
        <p role="status" className="mb-5 text-sm text-ink-soft">{filtered.length ? `${filtered.length} produto(s)` : "Nenhum produto encontrado."}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(({ name, slug, category }) => {
            const image = productPhotos[slug]?.[0];
            const heater = slug === "aquecedor-de-marmitas-veicular";
            const message = `Olá! Gostaria de uma cotação de ${name}${heater ? ` para ${capacity} marmitas` : ""}.`;
            return (
              <article key={slug} id={slug} className="flex scroll-mt-40 flex-col border border-rule bg-white">
                <div className="grid aspect-[4/3] place-items-center overflow-hidden bg-white p-4">
                  {image ? <img src={image} alt={name} loading="lazy" className="h-full w-full object-contain" /> : <span className="text-sm text-ink-soft">Foto indisponível</span>}
                </div>
                <div className="flex flex-1 flex-col gap-3 border-t border-rule p-5">
                  <span className="text-xs text-ink-soft">{categories[category]}</span>
                  <h2 className="serif text-2xl">{name}</h2>
                  <details className="text-sm text-ink-soft">
                    <summary className="cursor-pointer font-semibold text-ink">Ver detalhes</summary>
                    <p className="mt-2">{heater
                      ? "Aquecedor compacto com termostato, ligação à bateria do veículo e instalação sem cortes ou adaptações. Acompanha guia de instalação."
                      : "Consulte nossa equipe para confirmar medidas, materiais e disponibilidade."}</p>
                  </details>
                  {heater && (
                    <label className="grid gap-2 text-sm">
                      Capacidade
                      <select value={capacity} onChange={(event) => setCapacity(event.target.value)} className="border border-rule p-2">
                        <option value="4">4 marmitas</option><option value="6">6 marmitas</option>
                      </select>
                    </label>
                  )}
                  <a href={`https://wa.me/5531971775866?text=${encodeURIComponent(message)}`} className="mt-auto w-fit py-2 text-sm font-semibold text-brand hover:underline">Pedir cotação ↗</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
