import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Star, MapPin, Wrench, Instagram, MessageCircle, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

import heroWelding from "@/assets/hero-welding.jpg";
import kitchenRestaurant from "@/assets/kitchen-restaurant.jpg";
import factoryFloor from "@/assets/factory-floor.jpg";
import inoxDetail from "@/assets/inox-detail.jpg";
import segHospital from "@/assets/segment-hospital.jpg";
import segBakery from "@/assets/segment-bakery.jpg";
import segHotel from "@/assets/segment-hotel.jpg";
import segLab from "@/assets/segment-lab.jpg";
import procCutting from "@/assets/process-cutting.jpg";
import procFinishing from "@/assets/process-finishing.jpg";

const catalogUrl = "/produtos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Projetamos, fabricamos e instalamos soluções em aço inox sob" },
      {
        name: "description",
        content:
          "Fabricamos soluções completas em aço inox para restaurantes, hospitais, hotéis, laboratórios e indústrias. Projeto, fabricação e instalação sob medida.",
      },
      { property: "og:title", content: "Projetamos, fabricamos e instalamos soluções em aço inox sob" },
      {
        property: "og:description",
        content:
          "Fabricamos soluções completas em aço inox para restaurantes, hospitais, hotéis, laboratórios e indústrias. Projeto, fabricação e instalação sob medida.",
      },
      { property: "og:image", content: heroWelding },
      { name: "twitter:image", content: heroWelding },
    ],
  }),
  component: Index,
});

function CatalogLink({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href={catalogUrl}
      onClick={onClick}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink"
    >
      Catálogo de produtos <span aria-hidden="true">↗</span>
    </a>
  );
}

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const nav = [
    { label: "Fábrica", href: "#fabrica" },
    { label: "Segmentos", href: "#segmentos" },
    { label: "Processo", href: "#processo" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-4 px-6 lg:h-24 xl:px-12">
        <a href="#top" className="flex items-center gap-3" aria-label="MetalBoa">
          <img
            src="/metalboa-logo.png"
            alt="MetalBoa"
            width={1600}
            height={281}
            className="block h-auto w-48 object-contain sm:w-52 xl:w-60"
          />
        </a>
        <nav aria-label="Projetos sob medida" className="hidden flex-col items-start gap-2 lg:flex">
          <a href="#projetos" className="inline-flex items-center gap-2 border-l-2 border-brand pl-2 text-base font-semibold text-brand hover:underline">Projetos sob medida <span aria-hidden="true">↓</span></a>
          <div className="flex items-center gap-3 xl:gap-6">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft transition-colors hover:text-brand"
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden border-l border-rule pl-4 lg:block"><CatalogLink /></div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-ink lg:hidden"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-20 overflow-y-auto bg-white transition-all duration-300 ease-in-out lg:hidden flex flex-col ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-center border-b border-rule p-5"><CatalogLink onClick={() => setIsMobileMenuOpen(false)} /></div>
        <nav aria-label="Projetos sob medida" className="flex flex-col items-center justify-center gap-6 px-6 py-8">
          <a href="#projetos" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center gap-2 border-l-2 border-brand pl-2 text-base font-semibold text-brand hover:underline">Projetos sob medida <span aria-hidden="true">↓</span></a>
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-mono text-xl tracking-[0.2em] uppercase text-ink hover:text-brand transition-colors"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 border border-ink px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase text-ink hover:bg-ink hover:text-paper transition-all"
          >
            Solicitar Análise Técnica
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden bg-ink flex flex-col">
      <motion.div
        className="absolute top-0 w-[80vw] md:w-32 h-[200%] bg-white/10 blur-[40px] -rotate-45 z-20 pointer-events-none"
        initial={{ left: "-100%" }}
        animate={{ left: "150%" }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3, delay: 1 }}
      />
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <img
          src={kitchenRestaurant}
          alt="Cozinha profissional equipada em aço inox"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/50 to-ink/90" />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col justify-between px-6 pb-48 pt-48 md:px-12 md:pb-32 md:pt-56">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex items-center gap-3 text-paper/70"
        >
          <span className="h-px w-12 bg-paper/40" />
          <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
            Mais de 25 anos de experiência · Fabricação própria
          </span>
        </motion.div>

        <div className="grid grid-cols-12 gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="serif col-span-12 text-paper text-[clamp(1.8rem,7.5vw,7.5rem)] md:col-span-10 relative overflow-hidden pb-4 break-words leading-[1.05]"
          >
            <span className="relative z-10">Projetos em aço inox <em className="italic text-paper/80">sob medida.</em></span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="col-span-12 mt-8 flex flex-col items-start justify-between gap-6 md:col-span-12 md:flex-row md:items-end"
          >
            <p className="max-w-md text-paper/80 text-base leading-relaxed md:text-lg">
              Analisamos a necessidade da sua empresa, desenvolvemos o projeto, fabricamos com precisão e
              realizamos a instalação, entregando equipamentos em aço inox que aumentam a eficiência, a segurança
              e a durabilidade dos seus processos.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="#contato"
                className="laser-button inline-flex items-center justify-center gap-3 bg-brand px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-onbrand transition-all hover:text-onbrand text-center shadow-lg"
              >
                Solicitar análise técnica
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#projetos"
                className="laser-button-dark inline-flex items-center justify-center gap-3 border border-paper/40 px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-paper transition-all hover:border-paper hover:bg-paper/10 text-center"
              >
                Ver projetos
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom rail */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-paper/15 bg-ink/40 backdrop-blur">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-px bg-paper/15 md:grid-cols-4">
          {[
            ["25+", "Anos de experiência"],
            ["Mais de 2.400", "Soluções entregues"],
            ["AISI 304/430", "Aço certificado"],
            ["BR", "Atendemos todo o território nacional"],
          ].map(([n, l]) => (
            <div key={l} className="bg-ink brushed-steel px-5 py-4">
              <div className="serif text-paper text-chrome text-2xl md:text-3xl relative z-10">{n}</div>
              <div className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-paper/60 relative z-10">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpriteLogo({ row, col }: { row: number, col: number }) {
  return (
    <div className="w-32 h-20 md:w-40 md:h-24 overflow-hidden relative bg-white rounded-sm opacity-60 hover:opacity-100 transition-opacity flex-shrink-0 mx-4 md:mx-6 shadow-sm">
      <img 
        src="/grid.jpg" 
        alt="Logo Parceiro"
        className="absolute max-w-none"
        style={{
          width: '500%',
          height: '300%',
          left: `-${col * 100}%`,
          top: `-${row * 100}%`,
        }}
      />
    </div>
  );
}

function SingleLogo({ src }: { src: string }) {
  return (
    <div className="w-32 h-20 md:w-40 md:h-24 bg-white rounded-sm opacity-60 hover:opacity-100 transition-opacity flex items-center justify-center p-3 flex-shrink-0 mx-4 md:mx-6 shadow-sm">
      <img src={src} alt="Logo Parceiro" className="max-w-full max-h-full object-contain" />
    </div>
  );
}

function Clients() {
  const allLogos = [
    <SingleLogo key="cemig" src="/cemig.jpg" />,
    <SingleLogo key="ma" src="/ma.jpg" />,
    <SingleLogo key="remo" src="/remo.jpg" />,
    <SingleLogo key="ultra" src="/ultra.jpg" />,
    <SingleLogo key="encel" src="/encel.jpg" />,
    <SingleLogo key="als" src="/als.jpg" />,
    <SingleLogo key="panela" src="/panela.jpg" />,
    <SingleLogo key="ormimaq" src="/ormimaq.jpg" />,
    <SingleLogo key="goncalo" src="/goncalo.jpg" />,
    <SingleLogo key="gol" src="/gol.jpg" />
  ];

  const duplicatedLogos = [...allLogos, ...allLogos];

  return (
    <section className="bg-ink py-12 md:py-20 border-y border-rule overflow-hidden w-full max-w-[100vw]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 mb-10 text-center md:text-left">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand">Empresas que confiam na MetalBoa</span>
      </div>
      <div className="w-full flex flex-nowrap overflow-hidden marquee-mask">
        <div className="flex items-center justify-start animate-marquee whitespace-nowrap">
          {duplicatedLogos}
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="relative bg-ink px-6 py-32 md:px-12 md:py-48 text-paper overflow-hidden">
      <div className="absolute inset-0 glass-blue pointer-events-none"></div>
      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 gap-y-10 md:gap-6 z-10">
        <div className="col-span-12 md:col-span-5">
          <span className="eyebrow text-brand">— 01 / QUEM SOMOS</span>
          <h2 className="serif mt-6 text-paper text-[clamp(1.2rem,2.4vw,2.8rem)] leading-[1.2] break-words">
            Quem é a MetalBoa? Projetamos, fabricamos e instalamos equipamentos industriais
            em aço inox sob medida para operações que exigem desempenho, segurança e durabilidade.
          </h2>
          <p className="mt-8 text-paper/80 leading-relaxed font-semibold">
            Há mais de 25 anos desenvolvemos soluções industriais em aço inox para empresas que exigem
            precisão, durabilidade e confiabilidade. Cada projeto nasce da análise da necessidade do cliente.
            Nossa equipe desenvolve a solução, fabrica com qualidade e realiza a instalação, garantindo
            desempenho e longa vida útil.
          </p>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col gap-10 mt-10 md:mt-0">
          <div className="p-8 border border-paper/10 bg-paper/5">
             <h3 className="serif text-paper text-2xl mb-4">Competência técnica focada em resultados.</h3>
             <p className="text-paper/70 leading-relaxed">
               Nós sabemos que o seu maior desafio não é comprar aço, mas sim garantir que sua operação
               funcione sem interrupções. Nossa análise técnica garante que cada equipamento fabricado pela MetalBoa
               seja a resposta exata para a necessidade do seu processo produtivo.
             </p>
             <a
                href="#contato"
                className="mt-8 inline-flex items-center justify-center gap-3 border border-paper/40 px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-paper transition-all hover:border-paper hover:bg-paper/10"
              >
                Solicitar análise técnica
              </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Factory() {
  return (
    <section id="fabrica" className="relative brushed-steel text-paper">
      <div className="grid grid-cols-12">
        <div className="relative col-span-12 md:col-span-7 overflow-hidden">
          <motion.div className="mask-reveal-layer" initial={{ x: 0 }} whileInView={{ x: "100%" }} transition={{ duration: 1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }} viewport={{ once: true }} />
          <img
            src="https://i.postimg.cc/Bvpxhhtf/Chat-GPT-Image-16-de-jul-de-2026-09-09-55.png"
            alt="Fábrica MetalBoa"
            width={1920}
            height={1200}
            loading="lazy"
            className="h-[60vh] w-full object-cover md:h-[90vh]"
          />
        </div>
        <div className="col-span-12 flex flex-col justify-between p-8 md:col-span-5 md:p-16">
          <span className="eyebrow text-paper/60">— 02 / Nossa fábrica</span>
          <div className="mt-12 md:mt-0">
            <h2 className="serif text-paper text-[clamp(1.6rem,4.2vw,4rem)] break-words">
              Infraestrutura completa para desenvolver soluções em aço.
            </h2>
            <p className="mt-8 max-w-md text-paper/70 leading-relaxed">
              Operamos com equipamentos de corte, dobra e solda de alta
              precisão conferindo qualidade ao produto final e confiabilidade
              nos processos, garantindo padrão e excelência.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-px bg-paper/15">
              {[
                ["Corte, dobra e solda", "Alta precisão"],
                ["Tolerância", "Rigorosa"],
                ["Inox AISI", "Padrão Premium"],
                ["Acabamento", "Impecável"],
              ].map(([k, v]) => (
                <div key={k} className="bg-ink px-5 py-6">
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-paper/60">
                    {k}
                  </div>
                  <div className="serif mt-2 text-paper text-2xl">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MaterialBlock() {
  return (
    <section className="bg-paper px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 items-center gap-y-8 md:gap-8">
        <div className="col-span-12 md:col-span-5">
          <span className="eyebrow">— 03 / Matéria</span>
          <h2 className="serif mt-6 text-ink text-[clamp(1.75rem,4.5vw,4.5rem)] break-words">
            O detalhe que <em className="italic text-brand">você sente</em> ao
            tocar.
          </h2>
          <p className="mt-8 max-w-md text-ink-soft leading-relaxed">
            Acabamento escovado direção única. Soldas alisadas até
            desaparecerem. Na MetalBoa não tem emenda visível, não
            tem rebarba, não tem improviso.
          </p>
          <div className="mt-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
            <span className="h-px w-10 bg-ink-soft" />
            Acabamento escovado · Sanitário · Polido
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="col-span-12 md:col-span-7 md:col-start-6"
        >
          <img
            src={inoxDetail}
            alt="Detalhe do acabamento em aço inox"
            width={1600}
            height={1200}
            loading="lazy"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Segments() {
  const segments = [
    { name: "Restaurantes", img: kitchenRestaurant, kicker: "Cozinhas profissionais", body: "Bancadas, ilhas, coifas e estruturas que aguentam o ritmo das melhores cozinhas." },
    { name: "Hospitais", img: segHospital, kicker: "Ambientes clínicos", body: "Mobiliário inox que atende às normas de assepsia e durabilidade hospitalar." },
    { name: "Hotelaria", img: segHotel, kicker: "Back of house premium", body: "Cozinhas de hotel e resort projetadas para alto volume, com acabamento à altura da marca." },
    { name: "Laboratórios", img: segLab, kicker: "Laboratórios técnicos", body: "Bancadas, capelas e estruturas resistentes ao uso químico e à esterilização contínua." },
    { name: "Panificação", img: segBakery, kicker: "Padarias e confeitarias", body: "Mesas de trabalho, carrinhos e estruturas dimensionadas para a rotina da produção artesanal." },
  ];
  return (
    <section id="segmentos" className="relative brushed-steel text-paper">
      <div className="px-6 pt-24 md:px-12 md:pt-32">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-10 border-b border-paper/15 pb-10">
          <div>
            <span className="eyebrow text-paper/60">— 04 / Segmentos</span>
            <h2 className="serif mt-6 text-paper text-[clamp(1.8rem,4.8vw,5rem)] break-words">
              Onde a MetalBoa está.
            </h2>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] uppercase text-paper/60 md:block">
            Projetos pelo Brasil
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {segments.map((s, i) => {
          const reverse = i % 2 === 1;
          return (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className={`group grid grid-cols-12 items-center gap-6 border-b border-paper/15 py-16 md:gap-10 md:py-24 ${
                reverse ? "" : ""
              }`}
            >
              <div
                className={`col-span-12 md:col-span-7 ${
                  reverse ? "md:col-start-6" : ""
                }`}
              >
                <div className="overflow-hidden relative group rounded-sm laser-border">
                  <motion.div className="mask-reveal-layer" initial={{ x: 0 }} whileInView={{ x: "100%" }} transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }} viewport={{ once: true }} />
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                    src={s.img}
                    alt={s.name}
                    width={1280}
                    height={1600}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover md:aspect-[5/4]"
                  />
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center pointer-events-none border border-white/20">
                     <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-white drop-shadow-md">Explorar {s.kicker}</span>
                  </div>
                </div>
              </div>
              <div
                className={`col-span-12 md:col-span-4 ${
                  reverse ? "md:col-start-1 md:row-start-1" : "md:col-start-9"
                }`}
              >
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-paper/50">
                  0{i + 1} — {s.kicker}
                </div>
                <h3 className="serif mt-4 text-paper text-[clamp(2rem,3.4vw,3.4rem)]">
                  {s.name}
                </h3>
                <p className="mt-6 text-paper/70 leading-relaxed">{s.body}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { title: "Projeto", description: "Entendemos a operação e desenvolvemos o layout para o espaço.", image: "/projeto-3d-2.jpg", alt: "Modelagem de cozinha profissional" },
    { title: "Fabricação", description: "Produzimos as peças na nossa fábrica e cuidamos do acabamento.", image: procCutting, alt: "Etapa de corte na fabricação" },
    { title: "Instalação", description: "Montamos os equipamentos no local e conferimos o encaixe.", image: kitchenRestaurant, alt: "Cozinha profissional equipada" },
  ];

  return (
    <section id="processo" className="scroll-mt-24 border-y border-rule bg-white px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="serif text-4xl md:text-6xl">Do projeto à instalação</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="overflow-hidden border border-rule bg-paper">
              <img src={step.image} alt={step.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <h3 className="serif text-3xl"><span className="mr-3 font-mono text-sm text-brand">0{index + 1}</span>{step.title}</h3>
                <p className="mt-3 text-ink-soft">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  type Project = {
    id: string;
    title: string;
    category: string;
    description: string;
    render: string;
    renderAlt: string;
    alternateRenders?: { src: string; alt: string }[];
    layout: string;
    layoutAlt: string;
  };

  const projects: Project[] = [
    {
      id: "cozinha-integrada",
      title: "Cozinha integrada",
      category: "Cozinhas",
      description: "Cocção, preparo e lavagem organizados para acompanhar o ritmo da operação.",
      render: "/projects/cozinha-integrada-render.jpg",
      renderAlt: "Render de cozinha profissional integrada com equipe em operação",
      alternateRenders: [
        { src: "/projects/cozinha-integrada-render-2.jpg", alt: "Outra perspectiva renderizada da cozinha integrada" },
      ],
      layout: "/projects/cozinha-integrada-layout.png",
      layoutAlt: "Desenho técnico em perspectiva da cozinha integrada",
    },
    {
      id: "cozinha-formiga",
      title: "Cozinha Formiga",
      category: "Cozinhas",
      description: "Layout aberto com estações de trabalho e equipamentos distribuídos por fluxo.",
      render: "/projects/cozinha-formiga-render.jpg",
      renderAlt: "Render de cozinha industrial em perspectiva, com estações de preparo e cocção",
      layout: "/projects/cozinha-formiga-layout.png",
      layoutAlt: "Modelo 3D aberto do layout da cozinha Formiga",
    },
    {
      id: "ilha-coccao",
      title: "Ilha de cocção profissional",
      category: "Cocção e exaustão",
      description: "Equipamentos agrupados em uma ilha central com exaustão dedicada.",
      render: "/projects/cozinha-coccao-render.jpg",
      renderAlt: "Render de ilha compacta de cocção em aço inox",
      layout: "/projects/cozinha-coccao-layout.png",
      layoutAlt: "Modelo 3D da ilha de cocção com coifa e forno",
    },
    {
      id: "estoque-enxoval",
      title: "Estoque e enxoval",
      category: "Estoque",
      description: "Estantes planejadas para guardar insumos e materiais com fácil acesso.",
      render: "/projects/estoque-render.jpg",
      renderAlt: "Render de estoque organizado com estantes metálicas e caixas",
      layout: "/projects/estoque-layout.png",
      layoutAlt: "Modelo 3D de estantes para estoque e enxoval",
    },
    {
      id: "preparo-lavagem",
      title: "Preparo e higienização",
      category: "Preparo e lavagem",
      description: "Bancadas, cubas e áreas de apoio organizadas para uma rotina de lavagem eficiente.",
      render: "/projects/preparo-lavagem-render.jpg",
      renderAlt: "Render de área profissional de lavagem e preparo de alimentos",
      layout: "/projects/preparo-lavagem-layout.png",
      layoutAlt: "Modelo 3D de bancada com cubas e prateleira de apoio",
    },
    {
      id: "bancada-exaustao",
      title: "Bancada e exaustão",
      category: "Cocção e exaustão",
      description: "Bancada de apoio, coifa e dutos compatibilizados com o espaço disponível.",
      render: "/projects/bancada-exaustao-render.jpg",
      renderAlt: "Render de bancada inox com coifa, dutos e armário de apoio",
      layout: "/projects/bancada-exaustao-layout.png",
      layoutAlt: "Desenho técnico da bancada com dutos de exaustão e armário",
    },
    {
      id: "linha-coccao",
      title: "Linha de cocção e preparo",
      category: "Cocção e exaustão",
      description: "Cocção central e bancadas de apoio distribuídas para um fluxo contínuo.",
      render: "/projects/linha-coccao-render.jpg",
      renderAlt: "Render de cozinha profissional com linha de cocção e bancadas de preparo",
      layout: "/projects/linha-coccao-layout.png",
      layoutAlt: "Desenho técnico da linha de cocção com coifa e bancadas",
    },
    {
      id: "bancada-preparo-refrigerada",
      title: "Preparo com bancada refrigerada",
      category: "Preparo e lavagem",
      description: "Estação de preparo em inox com área de higienização e apoio refrigerado.",
      render: "/projects/bancada-preparo-render.jpg",
      renderAlt: "Chef preparando ingredientes em bancada profissional de inox com cuba",
      layout: "/projects/bancada-refrigerada-layout.png",
      layoutAlt: "Desenho técnico de bancada refrigerada com área de cuba e apoio",
    },
    {
      id: "cozinha-linha-amarela",
      title: "Cozinha com linha de cocção",
      category: "Cocção e exaustão",
      description: "Fritadeiras, chapa, refrigeração e bancadas reunidas em uma linha de produção.",
      render: "/projects/cozinha-linha-amarela-render.jpg",
      renderAlt: "Cozinha profissional com fritadeiras amarelas, chapa e equipe em operação",
      layout: "/projects/cozinha-linha-amarela-layout.png",
      layoutAlt: "Modelo 3D do layout da cozinha com equipamentos de cocção e refrigeração",
    },
    {
      id: "cozinha-ilha-central",
      title: "Cozinha com ilha central",
      category: "Cozinhas",
      description: "Estações de cocção, lavagem e preparo organizadas ao redor de uma ilha de trabalho.",
      render: "/projects/cozinha-ilha-render.jpg",
      renderAlt: "Cozinha industrial em inox com ilha central de trabalho e coifa ampla",
      layout: "/projects/cozinha-ilha-layout.png",
      layoutAlt: "Modelo 3D da cozinha com ilha central e bancadas perimetrais",
    },
    {
      id: "cozinha-exaustao-setorizada",
      title: "Cozinha com exaustão setorizada",
      category: "Cocção e exaustão",
      description: "Projeto de infraestrutura com coifas e dutos planejados para diferentes áreas de cocção.",
      render: "/projects/cozinha-exaustao-render.jpg",
      renderAlt: "Render de cozinha profissional com áreas setorizadas e sistema de exaustão",
      layout: "/projects/cozinha-exaustao-layout.png",
      layoutAlt: "Desenho técnico da cozinha com dutos e pontos de exaustão sobre a cobertura",
    },
    {
      id: "cozinha-mezanino",
      title: "Cozinha em dois níveis",
      category: "Cozinhas",
      description: "Aproveitamento vertical do espaço com áreas de apoio e equipamentos distribuídos em dois pavimentos.",
      render: "/projects/cozinha-mezanino-render.jpg",
      renderAlt: "Render de cozinha profissional organizada em dois níveis com escada de acesso",
      layout: "/projects/cozinha-mezanino-layout.png",
      layoutAlt: "Modelo 3D do projeto da cozinha em dois níveis",
    },
    {
      id: "mesa-aparador-inox",
      title: "Mesa inox com aparador e cesto",
      category: "Equipamentos inox",
      description: "Mesa de trabalho em inox com aparador perimetral, cesto embutido e prateleira inferior.",
      render: "/projects/mesa-aparador-render.jpg",
      renderAlt: "Mesa profissional de aço inox com aparador, cesto embutido e prateleira inferior",
      layout: "/projects/mesa-aparador-layout.png",
      layoutAlt: "Desenho técnico cotado da mesa em inox com aparador e cesto",
    },
    {
      id: "mesa-termica-quente",
      title: "Mesa térmica quente VMI",
      category: "Equipamentos inox",
      description: "Mesa térmica móvel com cubas para conservação aquecida e proteção superior.",
      render: "/projects/mesa-termica-render.jpg",
      renderAlt: "Mesa térmica profissional móvel com cubas e proteção superior",
      layout: "/projects/mesa-termica-layout.png",
      layoutAlt: "Modelo 3D cotado da mesa térmica quente VMI",
    },
    {
      id: "celula-solda-robotizada",
      title: "Célula de solda robotizada",
      category: "Fabricação",
      description: "Conjunto de soldagem com braço robótico integrado à estrutura e à exaustão dedicada.",
      render: "/projects/celula-solda-render.jpg",
      renderAlt: "Braço robótico soldando peças metálicas em célula industrial protegida",
      layout: "/projects/celula-solda-layout.png",
      layoutAlt: "Modelo 3D da célula de solda robotizada com coifa e duto de exaustão",
    },
    {
      id: "bancada-cuba-unica",
      title: "Bancada com cuba única",
      category: "Equipamentos inox",
      description: "Bancada de 1.200 × 800 × 900 mm com cuba de 700 × 600 × 300 mm e prateleira inferior.",
      render: "/projects/bancada-cuba-unica-render.jpg",
      renderAlt: "Bancada inox com uma cuba ampla e prateleira inferior",
      layout: "/projects/bancada-cuba-unica-layout.png",
      layoutAlt: "Desenho técnico da bancada de 1.200 por 800 milímetros com cuba única",
    },
    {
      id: "bancada-duas-prateleiras",
      title: "Bancada com duas prateleiras",
      category: "Equipamentos inox",
      description: "Superfície de trabalho de 2.500 × 500 mm com aparador e duas prateleiras inferiores.",
      render: "/projects/bancada-duas-prateleiras-render.jpg",
      renderAlt: "Bancada longa em aço inox com aparador e duas prateleiras inferiores",
      layout: "/projects/bancada-duas-prateleiras-layout.png",
      layoutAlt: "Desenho técnico cotado da bancada de 2.500 milímetros com duas prateleiras",
    },
    {
      id: "bancada-duas-cubas",
      title: "Bancada com duas cubas",
      category: "Equipamentos inox",
      description: "Bancada de 2.100 × 600 mm com duas cubas de 600 × 500 × 400 mm e prateleira inferior.",
      render: "/projects/bancada-duas-cubas-render.jpg",
      renderAlt: "Bancada inox profissional com duas cubas profundas e prateleira inferior",
      layout: "/projects/bancada-duas-cubas-layout.png",
      layoutAlt: "Desenho técnico da bancada de 2.100 milímetros com duas cubas",
    },
    {
      id: "bancada-armario-inferior",
      title: "Bancada com armário inferior",
      category: "Equipamentos inox",
      description: "Bancada móvel de 1.800 × 620 × 900 mm com cuba, portas inferiores e rodízios.",
      render: "/projects/bancada-armario-render.jpg",
      renderAlt: "Bancada em aço inox com cuba, armário inferior fechado e rodízios",
      layout: "/projects/bancada-armario-layout.png",
      layoutAlt: "Desenho técnico da bancada com cuba e armário inferior",
    },
    {
      id: "bancada-montagem",
      title: "Bancada para montagem de alimentos",
      category: "Equipamentos inox",
      description: "Estação móvel de montagem com cubas para ingredientes, prateleiras e área de apoio.",
      render: "/projects/bancada-sanduiche-render.jpg",
      renderAlt: "Estação inox para montagem de sanduíches com ingredientes, prateleiras e armário refrigerado",
      alternateRenders: [
        { src: "/projects/bancada-montagem-render.jpg", alt: "Modelo renderizado da bancada móvel para montagem com cubas e prateleiras" },
        { src: "/projects/bancada-montagem-render-2.jpg", alt: "Outra perspectiva da bancada de montagem com cubas e recipientes superiores" },
      ],
      layout: "/projects/bancada-montagem-layout.png",
      layoutAlt: "Desenho técnico cotado da estação móvel para montagem de alimentos",
    },
  ];

  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(0);
  const groups = ["Todos", "Cozinhas", "Cocção e exaustão", "Preparo e lavagem", "Estoque", "Equipamentos inox", "Fabricação"];
  const visible = projects.filter((project) => filter === "Todos" || project.category === filter);
  const current = visible[selected] ?? visible[0];

  return (
    <section id="projetos" className="scroll-mt-20 lg:scroll-mt-24 bg-paper px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-12 items-end gap-6 border-b border-rule pb-10">
          <div className="col-span-12 md:col-span-8">
            <span className="eyebrow">— 06 / Projetos sob medida</span>
            <h2 className="serif mt-6 text-ink text-[clamp(2.2rem,4.6vw,4.8rem)] leading-[1.08]">
              Cada operação pede um projeto <em className="italic text-brand">feito para ela.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4">
            <p className="text-ink-soft leading-relaxed">
              Explore o render e o layout técnico lado a lado. Cada solução começa pelo espaço, pelos equipamentos e pelo fluxo de trabalho de quem vai usar a cozinha.
            </p>
          </div>
        </div>

        <div className="relative mt-10 grid overflow-hidden bg-ink text-paper md:min-h-[360px] md:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-between gap-8 p-7 sm:p-10 md:col-span-5 md:p-12">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand">Do espaço ao fluxo</span>
              <h3 className="serif mt-5 text-3xl leading-tight sm:text-4xl">
                O projeto começa pelo trabalho que acontece aqui.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-paper/70">
              Cocção, preparo, higienização e estoque conectados em um ambiente pensado para a rotina real da equipe.
            </p>
          </div>
          <div className="relative min-h-[260px] md:col-span-7 md:min-h-full">
            <img
              src="/projects/chef-operacao.jpg"
              alt="Equipe de cozinha trabalhando em uma cozinha profissional"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent md:from-ink/30" />
            <span className="absolute bottom-5 right-5 border border-white/30 bg-ink/50 px-3 py-2 font-mono text-[9px] tracking-[0.18em] uppercase text-white backdrop-blur-sm">
              Planejamento · fabricação · instalação
            </span>
          </div>
        </div>

        <div className="mt-6"><ProjectQuote /></div>
        <div role="group" aria-label="Filtrar projetos por tipo" className="mt-10 flex flex-wrap gap-2">
          {groups.map((group) => (
            <button key={group} type="button" aria-pressed={filter === group}
              onClick={() => { setFilter(group); setSelected(0); }}
              className="border border-rule px-4 py-2 text-sm font-semibold transition-colors hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white">
              {group}
            </button>
          ))}
        </div>
        <Dialog>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((image, index) => (
              <DialogTrigger key={image.id} asChild>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-label={`Ver o render e o layout do projeto ${image.title}`}
                  className={`group relative min-h-[340px] overflow-hidden bg-ink text-left ${index === 0 ? "md:col-span-2 xl:min-h-[500px]" : ""}`}
                >
                  <img
                    src={image.render}
                    alt={image.renderAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/10 transition-colors group-hover:from-ink/95" />
                  <span className="absolute left-5 top-5 border border-white/40 bg-ink/45 px-3 py-2 font-mono text-[9px] tracking-[0.18em] uppercase text-white backdrop-blur-sm">
                    {image.category}
                  </span>
                  <span className="absolute right-5 top-5 hidden w-32 border border-white/70 bg-white p-1.5 shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-2 sm:block xl:w-40">
                    <img src={image.layout} alt="" loading="lazy" className="aspect-[4/3] w-full object-contain" />
                    <span className="mt-1 block text-center font-mono text-[8px] tracking-[0.16em] uppercase text-ink/70">Layout técnico</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 block p-5 text-white sm:p-7">
                    <span className="mb-3 block font-mono text-[9px] tracking-[0.2em] uppercase text-white/65">{String(index + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")} · Render + projeto</span>
                    <span className="serif block text-2xl leading-tight sm:text-3xl">{image.title}</span>
                    <span className="mt-2 block max-w-lg text-sm leading-relaxed text-white/75">{image.description}</span>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white transition-colors group-hover:text-brand">
                      Ver comparação <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                </button>
              </DialogTrigger>
            ))}
          </div>
          <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-6xl">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand">Estudo de projeto · {current.category}</span>
                <DialogTitle className="serif mt-2 text-3xl">{current.title}</DialogTitle>
              </div>
              <DialogDescription className="md:col-span-4">{current.description}</DialogDescription>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="space-y-4">
                <figure className="overflow-hidden border border-rule bg-ink">
                  <figcaption className="flex items-center justify-between gap-3 bg-ink px-4 py-3 font-mono text-[9px] tracking-[0.18em] uppercase text-white/75">
                    <span>01 · Renderização</span><span>Visualização do ambiente</span>
                  </figcaption>
                  <img src={current.render} alt={current.renderAlt} className="aspect-video w-full bg-paper object-contain" />
                </figure>
                {current.alternateRenders?.map((render, index) => (
                  <figure key={render.src} className="overflow-hidden border border-rule bg-ink">
                    <figcaption className="bg-ink px-4 py-3 font-mono text-[9px] tracking-[0.18em] uppercase text-white/75">
                      {String(index + 2).padStart(2, "0")} · Outra perspectiva
                    </figcaption>
                    <img src={render.src} alt={render.alt} className="aspect-video w-full bg-paper object-contain" />
                  </figure>
                ))}
              </div>
              <figure className="overflow-hidden border border-rule bg-[#e8e8e5]">
                <figcaption className="flex items-center justify-between gap-3 bg-white px-4 py-3 font-mono text-[9px] tracking-[0.18em] uppercase text-ink/70">
                  <span>03 · Layout técnico</span><span>Estudo de implantação</span>
                </figcaption>
                <img src={current.layout} alt={current.layoutAlt} className="aspect-[4/3] w-full object-contain md:aspect-[3/4]" />
              </figure>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
              <button type="button" className="font-mono text-[10px] tracking-[0.14em] uppercase text-brand" onClick={() => setSelected((selected + visible.length - 1) % visible.length)}>← Projeto anterior</button>
              <span className="font-mono text-[10px] text-ink-soft">{String(selected + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</span>
              <button type="button" className="font-mono text-[10px] tracking-[0.14em] uppercase text-brand" onClick={() => setSelected((selected + 1) % visible.length)}>Próximo projeto →</button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

function ProductCatalog() {
  return (
    <section aria-labelledby="catalog-title" className="relative bg-ink text-paper">
      <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-12 md:py-16">
        <div>
          <h2 id="catalog-title" className="serif text-4xl md:text-5xl">
            Explore nosso catálogo de produtos
          </h2>
          <p className="mt-4 max-w-lg text-paper/80">
            Conheça nossas bancadas, pias, estantes e outros equipamentos em aço inox.
          </p>
          <a
            href={catalogUrl}
            className="mt-7 inline-flex items-center gap-3 border border-paper px-5 py-3 font-mono text-sm transition-colors hover:bg-paper hover:text-ink"
          >
            Ver catálogo <span aria-hidden="true">→</span>
          </a>
        </div>
        <img
          src="/catalogo-bancada-inox.webp"
          alt="Bancada em aço inox do catálogo MetalBoa"
          className="aspect-video w-full rounded-sm bg-white object-contain"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Differentials() {
  const vantagens = [
    { t: "Resistência à corrosão", d: "O aço inox é altamente resistente à corrosão, tornando-o ideal para ambientes úmidos ou corrosivos." },
    { t: "Durabilidade", d: "O aço inox é conhecido por sua excepcional durabilidade. Ele é resistente a impactos, riscos e deformações, mantendo sua integridade estrutural ao longo do tempo." },
    { t: "Higiene e segurança alimentar", d: "O aço inox é um material higiênico e seguro para uso em aplicações alimentícias." },
    { t: "Estética e versatilidade", d: "O aço inox possui um acabamento brilhante e moderno, proporcionando uma estética sofisticada aos produtos fabricados com esse material." }
  ];
  const porqueEscolher = [
    { t: "Qualidade excepcional", d: "Os produtos em aço inox fabricados pela Metalboa são conhecidos por sua qualidade impecável, oferecendo durabilidade e desempenho superior." },
    { t: "Experiência comprovada", d: "Com mais de 25 anos de experiência, a Metalboa é uma empresa líder no setor de produtos em aço inox, demonstrando confiança e conhecimento na fabricação de produtos de alta qualidade." },
    { t: "Variedade de produtos", d: "A Metalboa oferece uma ampla gama de produtos em aço inox para atender às diversas necessidades dos clientes, desde utensílios domésticos até equipamentos industriais, garantindo soluções versáteis e adaptáveis." },
    { t: "Segurança como prioridade", d: "A segurança é uma prioridade para a Metalboa. Nós nos preocupamos em oferecer produtos em aço inox que atendem aos mais altos padrões de segurança. Desde a seleção dos materiais até o processo de fabricação, todos os nossos produtos são projetados e testados para garantir a segurança dos nossos clientes." }
  ];

  return (
    <section className="brushed-steel py-32 text-paper md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-24">
          <span className="eyebrow text-paper/60">— 07 / Vantagens do Aço Inox</span>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            {vantagens.map((v, i) => (
              <div key={v.t} className="bg-brand p-8 group transition-colors hover:bg-brand-deep rounded-sm">
                <div className="font-mono text-xl text-paper mb-4 bg-paper/20 w-10 h-10 flex items-center justify-center rounded-sm">0{i+1}</div>
                <h3 className="serif text-2xl mb-4 text-paper">{v.t}</h3>
                <p className="text-paper/80 text-sm leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <span className="eyebrow text-paper/60">— 08 / Porque escolher a MetalBoa?</span>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {porqueEscolher.map((p, i) => (
              <div key={p.t} className="bg-brand p-8 group transition-colors hover:bg-brand-deep flex gap-6 items-start rounded-sm">
                 <div className="font-mono text-xl text-paper bg-paper/20 w-12 h-12 flex items-center justify-center rounded-sm shrink-0">0{i+1}</div>
                 <div>
                    <h3 className="serif text-2xl mb-3 text-paper">{p.t}</h3>
                    <p className="text-paper/80 text-sm leading-relaxed">{p.d}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="bg-paper px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow">— 08 / Depoimento</span>
        <blockquote className="serif mt-10 text-ink text-[clamp(2rem,4.2vw,4.2rem)]">
          “Contratamos a MetalBoa para a cozinha de um restaurante onde o tempo
          de obra era o nosso maior risco.{" "}
          <em className="italic text-ink-soft">
            Entregaram peças que pareciam projetadas para o nosso chef — e
            instalaram em três dias.
          </em>
          ”
        </blockquote>
        <div className="mt-12 flex items-center gap-4 border-t border-rule pt-6">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink">
            Marcelo Andrade
          </div>
          <span className="h-px w-10 bg-rule" />
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
            Arquiteto · MA Studio
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const qs = [
    {
      q: "A MetalBoa atende todo o Brasil?",
      a: "Sim. Temos logística própria e equipe de instalação para projetos em qualquer estado brasileiro.",
    },
    {
      q: "Vocês trabalham sob medida?",
      a: "Toda a nossa produção é sob medida. Não trabalhamos com linha pronta — cada projeto começa do desenho.",
    },
    {
      q: "Quais tipos de aço são utilizados?",
      a: "Trabalhamos com AISI 304 (sanitário, padrão alimentício e hospitalar) e AISI 430, conforme a aplicação.",
    },
    {
      q: "Qual o prazo médio de entrega?",
      a: "Entre 20 e 45 dias úteis, dependendo do volume e da complexidade do projeto.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-paper px-6 pb-32 md:px-12 md:pb-48">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow">— 09 / Perguntas frequentes</span>
        <div className="mt-12 border-t border-rule">
          {qs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-rule">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-8 text-left"
                >
                  <span className="serif text-ink text-2xl md:text-3xl">
                    {item.q}
                  </span>
                  <span
                    className={`font-mono text-xl transition-transform duration-500 ${
                      isOpen ? "rotate-45 text-brand" : "text-ink"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] pb-8" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="min-h-0 max-w-2xl text-ink-soft leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectQuote() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-deep">
          Solicitar projeto sob medida
        </button>
      </DialogTrigger>
      <DialogContent className="inset-y-0 left-auto right-0 top-0 h-[100dvh] max-h-none w-full max-w-md translate-x-0 translate-y-0 content-start overflow-y-auto rounded-none">
        <DialogTitle>Solicitar projeto sob medida</DialogTitle>
        <DialogDescription>Conte o que você precisa. Você pode anexar fotos ou planta no WhatsApp.</DialogDescription>
        <form className="grid gap-4" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const message = `Olá! Gostaria de solicitar um projeto sob medida.\nCidade: ${data.get("city")}\nTipo de operação: ${data.get("operation")}\nDescrição: ${data.get("description")}`;
          window.location.href = `https://wa.me/5531971775866?text=${encodeURIComponent(message)}`;
        }}>
          <label className="grid gap-1 text-sm">Cidade<input name="city" required className="border border-rule p-3" /></label>
          <label className="grid gap-1 text-sm">Tipo de operação<input name="operation" required className="border border-rule p-3" /></label>
          <label className="grid gap-1 text-sm">O que você precisa?<textarea name="description" required rows={4} className="border border-rule p-3" /></label>
          <button type="submit" className="bg-brand px-5 py-3 text-sm font-semibold text-white">Continuar no WhatsApp</button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function CTA() {
  return (
    <section id="formulario" className="bg-paper py-32 md:py-48">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-12 gap-y-10 md:gap-6">
          <div className="col-span-12 md:col-span-5">
            <span className="eyebrow">— 10 / Inicie seu projeto</span>
            <h2 className="serif mt-6 text-ink text-[clamp(1.8rem,4.5vw,4.5rem)] leading-[1.1] break-words">
              Precisão a partir do <em className="italic text-ink-soft">primeiro contato</em>.
            </h2>
            <p className="mt-8 max-w-md text-ink-soft leading-relaxed">
              Fale diretamente com nossa engenharia. Entendemos sua demanda,
              desenhamos a solução e entregamos com o padrão MetalBoa.
            </p>
            <div className="mt-16 flex flex-col gap-3">
              <a
                href="mailto:vendas@metalboa.com.br"
                className="group flex items-center justify-between border-b border-ink/30 pb-4 transition-colors hover:border-ink"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  E-mail
                </span>
                <span className="serif text-ink text-xl md:text-2xl">
                  vendas@metalboa.com.br
                </span>
              </a>
              <a
                href="https://wa.me/5531971775866?text=Olá,%20gostaria%20de%20uma%20análise%20técnica%20para%20projeto%20em%20inox."
                className="group flex items-center justify-between border-b border-ink/30 pb-4 transition-colors hover:border-ink"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  WhatsApp
                </span>
                <span className="serif text-ink text-xl md:text-2xl">
                  (31) 97177-5866
                </span>
              </a>
              <a
                href="tel:3136212931"
                className="group flex items-center justify-between border-b border-ink/30 pb-4 transition-colors hover:border-ink"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Fixo
                </span>
                <span className="serif text-ink text-xl md:text-2xl">
                  (31) 3621-2931
                </span>
              </a>
              <div className="flex items-center justify-between pb-1">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Fábrica
                </span>
                <span className="serif text-ink text-sm md:text-xl max-w-[200px] text-right">
                  R. São Paulo, 229 - Celvia, Vespasiano - MG, 33200-608
                </span>
              </div>
            </div>
          </div>
          
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <div 
              className="bg-ink p-8 md:p-12 text-paper rounded-sm shadow-xl relative overflow-hidden group"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
              }}
            >
              <div className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 hidden md:block" style={{ background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.08), transparent 40%)' }} />
              <div className="relative z-10">
                <h3 className="serif text-3xl mb-8">Solicite uma análise técnica</h3>
                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-paper/70 block mb-2">Nome Completo</label>
                  <input type="text" className="w-full bg-transparent border-b border-paper/30 py-2 focus:outline-none focus:border-brand transition-colors text-paper text-base" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-paper/70 block mb-2">WhatsApp</label>
                  <input type="tel" className="w-full bg-transparent border-b border-paper/30 py-2 focus:outline-none focus:border-brand transition-colors text-paper text-base" placeholder="(00) 00000-0000" />
                </div>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-paper/70 block mb-2">Endereço Completo</label>
                  <input type="text" className="w-full bg-transparent border-b border-paper/30 py-2 focus:outline-none focus:border-brand transition-colors text-paper text-base" placeholder="Rua, Número, Bairro, Cidade" />
                </div>
                <div>
                  <label className="font-mono text-[11px] tracking-[0.2em] uppercase text-paper/70 block mb-2">Detalhes do Projeto</label>
                  <textarea className="w-full bg-transparent border-b border-paper/30 py-2 focus:outline-none focus:border-brand transition-colors text-paper min-h-[100px] text-base" placeholder="Como podemos ajudar?"></textarea>
                </div>
                <button type="submit" className="bg-brand text-onbrand py-4 font-mono text-[11px] tracking-[0.2em] uppercase hover:bg-brand-deep transition-colors mt-4 shadow-lg laser-button">
                  Enviar Solicitação
                </button>
              </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InstagramFeed() {
  const posts = [
    { id: 1, img: heroWelding, link: "https://www.instagram.com/metalurgica.lisboa/" },
    { id: 2, img: factoryFloor, link: "https://www.instagram.com/metalurgica.lisboa/" },
    { id: 3, img: heroWelding, link: "https://www.instagram.com/metalurgica.lisboa/" },
    { id: 4, img: factoryFloor, link: "https://www.instagram.com/metalurgica.lisboa/" },
  ];

  return (
    <section className="bg-paper py-24 md:py-32 border-t border-rule">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
        <div>
          <span className="eyebrow text-brand">— Social</span>
          <h2 className="serif mt-4 text-ink text-[clamp(1.8rem,3vw,3.5rem)] leading-[1.1]">
            Acompanhe a <em className="italic text-ink-soft">MetalBoa</em>
          </h2>
        </div>
        <a href="https://www.instagram.com/metalurgica.lisboa/" target="_blank" rel="noreferrer" className="laser-button inline-flex items-center gap-3 bg-brand px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-onbrand transition-all hover:text-onbrand shadow-lg">
          <Instagram className="w-4 h-4" />
          Siga no Instagram
        </a>
      </div>
      
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post) => (
            <a key={post.id} href={post.link} target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-sm bg-ink">
              <img src={post.img} alt="Instagram post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-brand/0 transition-colors duration-300 group-hover:bg-brand/60 flex items-center justify-center">
                <Instagram className="text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 w-10 h-10" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12">
        <div className="grid grid-cols-12 gap-6 border-b border-paper/15 pb-12">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/metalboa-logo.png" alt="MetalBoa" width={1600} height={281} className="h-auto w-44 rounded-sm bg-white px-2 py-1 object-contain" />
            </div>
            <p className="serif mt-8 max-w-md text-paper/80 text-xl">
              Fabricação e instalação de soluções completas em aço inox para os ambientes mais exigentes do país.
            </p>
          </div>
          <div className="col-span-6 md:col-span-2 md:col-start-7">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-paper/50">Navegação</div>
            <ul className="mt-4 space-y-2">
              {[
                ["Fábrica", "#fabrica"],
                ["Segmentos", "#segmentos"],
                ["Processo", "#processo"],
                ["Projetos", "#projetos"],
              ].map(([l, h]) => (
                <li key={l}><a href={h} className="text-paper/80 transition-colors hover:text-paper">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-paper/50">Soluções</div>
            <ul className="mt-4 space-y-2 text-paper/80">
              <li>Bancadas em inox</li>
              <li>Pias e cubas</li>
              <li>Carrinhos</li>
              <li>Estruturas sob medida</li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-3">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-paper/50">Contato</div>
            <ul className="mt-4 space-y-2 text-paper/80">
              <li>vendas@metalboa.com.br</li>
              <li>(31) 97177-5866</li>
              <li>(31) 3621-2931</li>
              <li>Vespasiano · MG</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 pt-8 font-mono text-[10px] tracking-[0.2em] uppercase text-paper/50 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} MetalBoa · Indústria e Comércio</span>
          <span>Fabricação própria · Entrega nacional</span>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className={`fixed top-1/2 -translate-y-1/2 z-[101] bg-[#1e4b8a] text-white p-2 md:hidden rounded-l-md shadow-md border border-[#444] border-r-0 transition-all duration-300 ${isOpen ? 'right-[52px]' : 'right-0'}`}
        aria-label="Toggle menu"
      >
        {isOpen ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>
      <div className={`fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex-col gap-1 pr-1 transition-all duration-300 flex ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto"}`}>
        <a href="#top" title="Destaques" className="bg-[#1e4b8a] hover:bg-[#143666] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center">
          <Star className="w-5 h-5" />
        </a>
        <a href="https://maps.app.goo.gl/search/R.+S%C3%A3o+Paulo,+229+-+Celvia,+Vespasiano+-+MG,+33200-608" title="Localização" target="_blank" rel="noreferrer" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center mt-1 border border-[#444] border-r-0">
          <MapPin className="w-5 h-5" />
        </a>
        <a href="#formulario" title="Análise Técnica" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center border border-[#444] border-r-0">
          <Wrench className="w-5 h-5" />
        </a>
        <a href="https://www.instagram.com/metalurgica.lisboa/" title="Instagram" target="_blank" rel="noreferrer" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center border border-[#444] border-r-0">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="https://wa.me/5531971775866?text=Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es" title="WhatsApp" target="_blank" rel="noreferrer" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center border border-[#444] border-r-0 glow-pulse">
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </>
  );
}

function BlueprintLines() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03] mix-blend-difference hidden md:block">
      <div className="w-full h-full border-x border-rule/50 mx-auto max-w-[1600px] grid grid-cols-12 gap-6 px-12">
        {[...Array(11)].map((_, i) => (
          <div key={i} className="col-span-1 border-r border-rule/50 h-full"></div>
        ))}
      </div>
    </div>
  );
}



function Index() {
  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden overflow-y-auto flex flex-col min-h-screen">
      <main className="bg-paper text-ink relative overflow-x-hidden overflow-y-clip w-full flex-1">
        <BlueprintLines />
        <Header />
        <FloatingActions />
        <Hero />
        <Clients />
        <Manifesto />
        <Factory />
        <MaterialBlock />
        <Segments />
        <Process />
        <Projects />
        <ProductCatalog />
        <Differentials />
        <Testimonial />
        <Faq />
        <InstagramFeed />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}
