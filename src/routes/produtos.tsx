import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import factoryPhoto from "@/assets/factory-floor.jpg";
import { heaterPhotos } from "@/components/heater-photos";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import photos from "@/assets/product-photos.json";

export const Route = createFileRoute("/produtos")({
  head: () => ({ meta: [{ title: "Catálogo de produtos | Metalboa" }] }),
  component: ProductsPage,
});

const productPhotos: Record<string, string[]> = photos;

type CatalogProduct = { name: string; slug: string };

const catalogs: Partial<Record<"atacado" | "varejo", CatalogProduct[]>> = {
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
};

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
            href="/produtos/aquecedor-de-marmitas-veicular"
            className="mt-8 inline-flex w-fit items-center gap-3 bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            Conhecer o aquecedor <span aria-hidden="true">→</span>
          </a>
          <a href="#catalogo" className="mt-4 w-fit text-sm font-semibold text-brand hover:underline">Explorar produtos ↓</a>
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

const productPageCopy: Record<string, { text: string; points: string[] }> = {
  "estufas": { text: "Expositores sob medida para padarias, lanchonetes e restaurantes, com versões para aquecer, resfriar ou expor alimentos.", points: ["Versões aquecidas a gás ou elétricas","Opções refrigeradas com placas de gelo ou motor","Bandejas e acabamento externo em aço inox"] },
  "estantes-aco-galvanizado": { text: "Estantes em aço galvanizado para organizar materiais e aproveitar a altura do ambiente.", points: ["Aço galvanizado", "Confirme medidas e carga por prateleira"] },
  "carrinho-de-hot-dog-e-churrasco": { text: "Carrinho para serviço móvel de cachorro-quente e churrasco, com corpo galvanizado e pintura eletrostática branca.", points: ["Tampo em aço inox 430","Recipientes e tampas em alumínio"] },
  "carrinho-de-hot-dog": { text: "Carrinho para preparo e venda de cachorro-quente, com corpo galvanizado e pintura eletrostática branca.", points: ["Tampo em aço inox 430","Recipientes e tampas em alumínio"] },
  "carrinho-de-churrasco": { text: "Carrinho para preparo e serviço de churrasco em operações móveis.", points: ["Uso em serviço de alimentação", "Consulte dimensões e configuração"] },
  "carro-agua-de-coco": { text: "Carro para operações de venda de água de coco.", points: ["Uso em pontos móveis de venda", "Consulte capacidade e acessórios"] },
  "forno-eletrico": { text: "Forno com controle digital da temperatura e ajuste independente das resistências.", points: ["220 V · 6 kW","Temperatura máxima de 450 °C","Câmara em inox série 400"] },
  "torre-gela-coco": { text: "Resfria água de coco em uma serpentina de alumínio usando gelo, sem alimentação elétrica.", points: ["Tanque para cerca de 15 kg de gelo moído","Serpentina com capacidade aproximada de 650 ml","Inclui peneira e furador de coco"] },
  "carro-de-pipoca": { text: "Carrinho com vitrine dividida para pipocas doces e salgadas.", points: ["Dimensões de 84 × 58 × 120 cm","Inclui pipoqueira e fogão de uma boca de baixa pressão","Tampo em inox 430"] },
  "carro-para-transporte": { text: "Carrinho para movimentar alimentos, utensílios e ingredientes em cozinhas e serviços de alimentação.", points: ["Dimensões de 80 × 40 × 95 cm","Bandejas com 3 ou 8 cm de profundidade"] },
  "colher-inox-para-caldeirao": { text: "Colher de cabo longo em aço inox série 300 para preparo em caldeirões.", points: ["MLCI60 · 60 cm","MLCI80 · 80 cm","MLCI100 · 100 cm"] },
  "telas-de-aluminio": { text: "Telas em alumínio para operações de preparo de alimentos.", points: ["Alumínio", "Consulte formatos, dimensões e aplicações"] },
  "taboleiros": { text: "Conjunto de tabuleiros em aço inox para uso no forno, na geladeira ou no freezer.", points: ["Limpeza com esponja macia e sabão neutro","Misturas muito líquidas podem vazar pelas quinas"] },
  "bancadas-inox": {
    text: "Mesas e bancadas em aço inox para ambientes comerciais e residenciais. O material combina durabilidade e facilidade de higienização, com aplicações em restaurantes, bares, cozinhas profissionais, laboratórios, churrasqueiras e áreas de serviço.",
    points: ["Aplicações comerciais e residenciais", "Fácil higienização", "Consulte opções e medidas com a equipe"],
  },
  "estantes-inox": {
    text: "Prateleiras em aço inox para organização e armazenamento em cozinhas domésticas e profissionais, restaurantes, lanchonetes e outros ambientes comerciais. Há opções lisas e gradeadas, em diferentes configurações.",
    points: ["Opções lisas e gradeadas", "Configurações com 3, 4 ou 6 prateleiras", "Linha lisa MLEI 30 · 98, 148 ou 198 × 90 × 30 cm, conforme o número de prateleiras", "Linha lisa MLEI 42 · 98, 148 ou 198 × 90 × 40 cm, conforme o número de prateleiras"],
  },
  pasteleira: {
    text: "Equipamento para preparo de frituras com tacho removível, que facilita a limpeza e a troca de óleo. Conforme o modelo, acompanha prateleiras em aço inox, escorredor, tacho esmaltado, queimador a gás e conjunto de mangueira, registro e abraçadeiras para alta pressão.",
    points: ["Modelos MLPB, MLPAI e MLPFI", "Medidas entre 53 × 53 × 85 cm e 70 × 55 × 174 cm", "Consulte os itens inclusos em cada configuração"],
  },
  "escorredor-de-fritura": {
    text: "Escorredor em aço inox para drenar o óleo após a fritura e manter a área de preparo mais organizada. A MetalBoa também fabrica este produto sob medida.",
    points: ["Construção em aço inox", "Pode ser fabricado sob medida", "O óleo pode ser recolhido na bandeja ou direcionado para um recipiente separado"],
  },
  "forma-de-gelo": {
    text: "Forma em aço inox para produção de barras de gelo de 10 kg ou 25 kg. Também pode ser fabricada em outros tamanhos, conforme o projeto do cliente. As soldas são feitas pelo processo TIG e as formas são testadas contra vazamento.",
    points: ["Modelos padrão para barras de 10 kg e 25 kg", "Opções em ligas inox das linhas 200, 300 e 400", "Fabricação conforme projeto, mediante consulta"],
  },
};

const categories = { atacado: "Atacado", varejo: "Varejo" };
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
            <Link to="/" className="inline-flex items-center gap-2 border border-brand px-4 py-2 text-brand transition-colors hover:bg-brand hover:text-white"><span aria-hidden="true">←</span> Projetos sob medida</Link>
            <Link to="/produtos" aria-current="page" className="border-b-2 border-brand py-2 text-brand">Catálogo de produtos</Link>
          </nav>
        </div>
      </header>
      <HeaterBanner />
      <section id="catalogo" className="mx-auto max-w-[1600px] scroll-mt-36 px-6 py-12 md:px-12">
        <h1 className="serif text-4xl md:text-5xl">Catálogo de produtos</h1>
        <div className="my-6 flex flex-wrap items-end gap-4 border border-rule bg-brand-soft p-5">
          <label className="grid min-w-0 flex-1 basis-56 gap-2 text-sm font-semibold">
            Buscar produto
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: bancada inox" className="w-full border border-rule bg-white px-4 py-3" />
          </label>
          <div role="group" aria-label="Categorias" className="flex flex-wrap gap-2">
            {Object.entries({ todos: "Todos", ...categories }).map(([value, label]) => (
              <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
                className="border border-rule bg-white px-4 py-3 text-sm font-semibold hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white">
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { setQuery(""); setCategory("todos"); }} className="px-2 py-3 text-sm font-semibold text-brand">Limpar filtros</button>
        </div>
        <p role="status" className="mb-5 text-sm text-ink-soft">{filtered.length ? `${filtered.length} produto(s)` : "Nenhum produto encontrado."}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(({ name, slug, category }) => {
            const image = productPhotos[slug]?.[0];
            const heater = slug === "aquecedor-de-marmitas-veicular";
            const specs = productPageCopy[slug];
            const message = `Olá! Gostaria de uma cotação de ${name}${heater ? ` para ${capacity} marmitas` : ""}.`;
            return (
              <article key={slug} id={slug} className="flex scroll-mt-40 flex-col overflow-hidden rounded-sm border border-rule bg-white">
                <div className="grid aspect-[4/3] place-items-center overflow-hidden bg-white p-4">
                  {image ? <img src={image} alt={name} loading="lazy" className="h-full w-full object-contain" /> : <span className="text-sm text-ink-soft">Foto indisponível</span>}
                </div>
                <div className="flex flex-1 flex-col gap-3 border-t border-rule p-5">
                  <span className="text-xs text-ink-soft">{categories[category]}</span>
                  <h2 className="serif text-2xl">{name}</h2>
                  {(heater || specs?.points[0]) && <p className="text-sm font-medium text-brand">{heater ? "4 ou 6 marmitas" : specs?.points[0]}</p>}
                  {!heater && specs && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <button type="button" className="w-fit text-sm font-semibold text-brand hover:underline">Ver ficha técnica →</button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-4xl">
                        <DialogTitle className="serif text-3xl">{name}</DialogTitle>
                        <div className="grid gap-6 sm:grid-cols-2">
                          {image && <img src={image} alt={name} className="aspect-square w-full bg-white object-contain" />}
                          <div>
                            <DialogDescription>{specs.text}</DialogDescription>
                            <ul className="my-4 divide-y divide-rule border-y border-rule text-sm">
                              {specs.points.map((point) => <li key={point} className="py-2">{point}</li>)}
                            </ul>
                            <a href={`https://wa.me/5531971775866?text=${encodeURIComponent(message)}`} className="inline-flex bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep">Pedir cotação ↗</a>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                  {heater && <Link to="/produtos/aquecedor-de-marmitas-veicular" className="text-sm font-semibold text-brand hover:underline">Ver ficha completa →</Link>}
                  {heater && (
                    <label className="grid gap-2 text-sm">
                      Capacidade
                      <select value={capacity} onChange={(event) => setCapacity(event.target.value)} className="border border-rule p-2">
                        <option value="4">4 marmitas</option><option value="6">6 marmitas</option>
                      </select>
                    </label>
                  )}
                  <a href={`https://wa.me/5531971775866?text=${encodeURIComponent(message)}`} className="mt-auto inline-flex w-fit bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep">Pedir cotação ↗</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="sobre-metalboa" className="border-t border-rule bg-white">
        <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-12">
          <img src={factoryPhoto} alt="Área de fabricação da MetalBoa" loading="lazy" className="aspect-video w-full object-cover" />
          <div>
            <h2 id="sobre-metalboa" className="serif text-4xl">Fabricação própria em Vespasiano</h2>
            <p className="mt-4 max-w-lg text-ink-soft">Há mais de 25 anos, a MetalBoa desenvolve e fabrica equipamentos em aço inox em Minas Gerais e atende clientes em todo o Brasil.</p>
            <Link to="/" className="mt-5 inline-block font-semibold text-brand hover:underline">Conheça os projetos da MetalBoa →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
