import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Star, MapPin, Wrench, Instagram, MessageCircle, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

import logoAsset from "@/assets/metalboa-logo.png.asset.json";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MetalBoa — Engenharia em aço inox para projetos profissionais" },
      {
        name: "description",
        content:
          "Fabricamos soluções completas em aço inox para restaurantes, hospitais, hotéis, laboratórios e indústrias. Projeto, fabricação e instalação sob medida.",
      },
      { property: "og:title", content: "MetalBoa — Engenharia em aço inox" },
      {
        property: "og:description",
        content:
          "Soluções completas em aço inox para projetos profissionais. Fabricação própria com precisão de engenharia.",
      },
      { property: "og:image", content: heroWelding },
      { name: "twitter:image", content: heroWelding },
    ],
  }),
  component: Index,
});

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: "Fábrica", href: "#fabrica" },
    { label: "Segmentos", href: "#segmentos" },
    { label: "Processo", href: "#processo" },
    { label: "Projetos", href: "#projetos" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "shimmer-bg border-rule shadow-sm"
          : "bg-transparent border-white/20"
      }`}
    >
      <div className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 transition-all duration-500 md:px-12 ${scrolled ? "py-4 md:py-5" : "py-6 md:py-8"}`}>
        <a href="#top" className="flex items-center gap-3" aria-label="MetalBoa">
          <img
            src={logoAsset.url}
            alt="MetalBoa"
            width={180}
            height={90}
            className={`h-16 w-auto md:h-24 object-contain transition-all duration-500 ${!scrolled && !isMobileMenuOpen ? "brightness-0 invert" : ""}`}
          />
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors ${
                scrolled
                  ? "text-ink-soft hover:text-ink"
                  : "text-paper/80 hover:text-paper shadow-sm"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="#contato"
            className={`hidden md:inline-flex group items-center gap-2 border px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase transition-all ${
              scrolled
                ? "border-ink text-ink hover:bg-ink hover:text-paper"
                : "border-paper text-paper hover:bg-paper hover:text-ink"
            }`}
          >
            Orçamento
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors ${
              scrolled || isMobileMenuOpen ? "text-ink" : "text-paper"
            }`}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[72px] bg-paper transition-all duration-300 ease-in-out md:hidden flex flex-col ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8 pb-32">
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
            Solicitar Orçamento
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
          src={heroWelding}
          alt="Soldagem de precisão em aço inox"
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80" />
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
            className="serif col-span-12 text-paper text-[clamp(2rem,8.5vw,8.5rem)] md:col-span-10 relative overflow-hidden pb-4 break-words"
          >
            <span className="relative z-10">Aço inox que transforma{" "}
            <em className="italic text-paper/70">projetos</em> em referência.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="col-span-12 mt-8 flex flex-col items-start justify-between gap-6 md:col-span-12 md:flex-row md:items-end"
          >
            <p className="max-w-md text-paper/80 text-base leading-relaxed md:text-lg">
              Engenharia, fabricação e instalação de soluções completas em aço
              inox para os ambientes mais exigentes do país.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="#contato"
                className="laser-button inline-flex items-center justify-center gap-3 bg-brand px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-onbrand transition-all hover:text-onbrand text-center shadow-lg"
              >
                Solicitar orçamento
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#projetos"
                className="laser-button-dark inline-flex items-center justify-center gap-3 border border-paper/40 px-6 py-4 font-mono text-[11px] tracking-[0.2em] uppercase text-paper transition-all hover:border-paper hover:bg-paper/10 text-center"
              >
                Conheça nossos projetos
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
            ["2.400+", "Projetos entregues"],
            ["AISI 304/430", "Aço certificado"],
            ["BR", "Entrega nacional"],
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
  const gridLogos: JSX.Element[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      gridLogos.push(<SpriteLogo key={`grid-${row}-${col}`} row={row} col={col} />);
    }
  }

  const singleLogos = [
    <SingleLogo key="als" src="/als.jpg" />,
    <SingleLogo key="panela" src="/panela.jpg" />,
    <SingleLogo key="goncalo" src="/goncalo.jpg" />,
    <SingleLogo key="gol" src="/gol.jpg" />
  ];

  const allLogos = [...gridLogos, ...singleLogos];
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
          <h2 className="serif mt-6 text-paper text-[clamp(1.5rem,3vw,3.5rem)] leading-[1.1] break-words">
            SOMOS UMA ORGANIZAÇÃO COM MAIS DE 25 ANOS DE EXPERIÊNCIA NA FABRICAÇÃO E DESENVOLVIMENTO DE EQUIPAMENTOS E ARTEFATOS EM AÇO INOXIDÁVEL.
          </h2>
          <p className="mt-8 text-paper/80 leading-relaxed font-semibold">
            Com qualidade e eficiência atendemos parceiros e clientes em todo o Brasil. Nossa sede está localizada na cidade de Vespasiano, região metropolitana de Belo Horizonte, onde com nossa equipe de profissionais ajudamos a realizar os sonhos e satisfazer as necessidades de pessoas ou empresas que nos procuram com projetos ou ideias a serem construídas com alto nível de qualidade e confiabilidade.
          </p>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col gap-10 mt-10 md:mt-0">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand mb-3">MISSÃO</div>
            <p className="text-paper/80 leading-relaxed uppercase text-sm font-semibold">ATENDER AOS DESEJOS DE PESSOAS E OU ORGANIZAÇÕES QUE NECESSITEM DE EQUIPAMENTOS ROBUSTOS E COM ALTO NÍVEL DE QUALIDADE, TRAZENDO SATISFAÇÃO, PRATICIDADE E LUCRATIVIDADE PARA SUA DEMANDA DE FORMA SUSTENTÁVEL.</p>
          </div>
          <div className="border-t border-paper/15 pt-10">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand mb-3">VISÃO</div>
            <p className="text-paper/80 leading-relaxed uppercase text-sm font-semibold">SER REFERÊNCIA NO MERCADO QUE ATUAMOS EM NOSSO ESTADO DE ORIGEM NO PERÍODO DE TRÊS ANOS, SEMPRE CONTANDO COM O APOIO DE NOSSOS COLABORADORES, PARCEIROS ATUAIS E DOS QUE AINDA FARÃO PARTE DE NOSSA JORNADA.</p>
          </div>
          <div className="border-t border-paper/15 pt-10">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand mb-3">VALORES</div>
            <p className="text-paper/80 leading-relaxed uppercase text-sm font-semibold">NÃO ABRIMOS MÃO DA QUALIDADE DE NOSSOS PRODUTOS VISANDO A SEGURANÇA E SATISFAÇÃO DE NOSSOS PARCEIROS. COMPROMISSO, ÉTICA E HONESTIDADE, NOS MANTÉM ÁVIDOS NA BUSCA POR NOSSAS METAS E OBJETIVOS. RESPEITO POR NOSSOS CLIENTES, FORNECEDORES E TAMBÉM CONCORRENTES, QUE JUNTOS A NÓS SÃO A FORÇA MOTRIZ DESTA ORGANIZAÇÃO.</p>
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
            src={factoryFloor}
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
              Infraestrutura completa de engenharia em aço.
            </h2>
            <p className="mt-8 max-w-md text-paper/70 leading-relaxed">
              Operamos com máquinas de corte a laser, dobradeiras de alta
              precisão e bancadas de solda rigorosamente equipadas.
              Cada etapa do processo acontece dentro da MetalBoa — garantindo
              padrão e excelência.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-px bg-paper/15">
              {[
                ["Corte a Laser", "Alta precisão"],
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
            Cantos arredondados sob raio de 3 mm. Acabamento escovado direção
            única. Soldas alisadas até desaparecerem. O inox da MetalBoa não
            tem emenda visível, não tem rebarba, não tem improviso.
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
            05 segmentos · 12 estados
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
    ["Planejamento", "Visita técnica, levantamento e briefing com sua equipe."],
    ["Projeto", "Desenho 2D e 3D, especificação de chapa e acabamento."],
    ["Corte", "Laser de fibra com tolerância de décimos de milímetro."],
    ["Dobra", "CNC com programação dedicada para cada peça."],
    ["Soldagem", "TIG em atmosfera de argônio, junta contínua e alisada."],
    ["Acabamento", "Escovação, polimento e inspeção peça por peça."],
    ["Entrega", "Logística própria com proteção dedicada para inox."],
    ["Instalação", "Equipe MetalBoa no canteiro, do nivelamento ao teste."],
  ];

  return (
    <section id="processo" className="relative bg-paper">
      <div className="relative grid grid-cols-12">
        <div className="col-span-12 md:col-span-6">
          <div className="sticky top-0 h-[60vh] md:h-screen">
            <img
              src={procCutting}
              alt="Corte a laser de chapa inox"
              width={1600}
              height={1100}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="col-span-12 px-6 py-24 md:col-span-6 md:px-16 md:py-32">
          <span className="eyebrow">— 05 / Como fabricamos</span>
          <h2 className="serif mt-6 text-ink text-[clamp(2.2rem,4vw,4rem)]">
            Oito etapas. <em className="italic text-brand">Zero atalhos.</em>
          </h2>
          <ol className="mt-16 space-y-px bg-rule">
            {steps.map(([t, d], i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className="group flex items-start gap-6 bg-paper py-6"
              >
                <span className="font-mono text-[11px] tracking-[0.15em] text-brand pt-1">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <div className="serif text-ink text-2xl md:text-3xl">{t}</div>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{d}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className="bg-paper px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-12 items-end gap-6 border-b border-rule pb-10">
          <div className="col-span-12 md:col-span-8">
            <span className="eyebrow">— 06 / Projetos realizados</span>
            <h2 className="serif mt-6 text-ink text-[clamp(2.2rem,4.6vw,4.8rem)]">
              Cada projeto é um <em className="italic text-brand">retrato</em>{" "}
              da operação que ele serve.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4">
            <p className="text-ink-soft leading-relaxed">
              Selecionamos três entregas recentes que mostram como a MetalBoa
              traduz exigência operacional em peças de aço.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-6">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="col-span-12 md:col-span-8 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={kitchenRestaurant}
                alt="Cozinha profissional entregue pela MetalBoa"
                width={1280}
                height={1600}
                loading="lazy"
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 border border-white/20 pointer-events-none">
                <span className="font-mono text-white/90 tracking-widest text-[11px] uppercase mb-2">Visão Interna</span>
                <span className="serif text-white text-3xl">Detalhes do Projeto +</span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-rule pt-4">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Restaurante · São Paulo
                </div>
                <div className="serif mt-2 text-ink text-2xl">Cozinha completa, 142 m²</div>
              </div>
              <span className="font-mono text-[11px] text-ink-soft">2024</span>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="col-span-12 md:col-span-4 md:mt-32 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={segHotel}
                alt="Cozinha de hotel"
                width={1280}
                height={1600}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 border border-white/20 pointer-events-none">
                <span className="font-mono text-white/90 tracking-widest text-[11px] uppercase mb-2">Visão Interna</span>
                <span className="serif text-white text-3xl">Detalhes do Projeto +</span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-rule pt-4">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Rede hoteleira · RJ
                </div>
                <div className="serif mt-2 text-ink text-2xl">Back of house</div>
              </div>
              <span className="font-mono text-[11px] text-ink-soft">2024</span>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="col-span-12 md:col-span-5 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={segHospital}
                alt="Mobiliário hospitalar inox"
                width={1280}
                height={1600}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 border border-white/20 pointer-events-none">
                <span className="font-mono text-white/90 tracking-widest text-[11px] uppercase mb-2">Visão Interna</span>
                <span className="serif text-white text-3xl">Detalhes do Projeto +</span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-rule pt-4">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Hospital · MG
                </div>
                <div className="serif mt-2 text-ink text-2xl">Bancadas clínicas</div>
              </div>
              <span className="font-mono text-[11px] text-ink-soft">2023</span>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="col-span-12 md:col-span-7 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={procFinishing}
                alt="Acabamento manual"
                width={1600}
                height={1100}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-white/5 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 border border-white/20 pointer-events-none">
                <span className="font-mono text-white/90 tracking-widest text-[11px] uppercase mb-2">Visão Interna</span>
                <span className="serif text-white text-3xl">Detalhes do Projeto +</span>
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-rule pt-4">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft">
                  Fábrica · São Paulo
                </div>
                <div className="serif mt-2 text-ink text-2xl">Acabamento manual</div>
              </div>
              <span className="font-mono text-[11px] text-ink-soft">Em produção</span>
            </figcaption>
          </motion.figure>
        </div>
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
                href="https://wa.me/5531971775866?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20projeto%20em%20inox."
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
                <h3 className="serif text-3xl mb-8">Solicite um orçamento</h3>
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
              <img src={logoAsset.url} alt="MetalBoa" width={36} height={36} className="h-9 w-9 object-contain invert brightness-200" />
              <span className="font-mono text-[11px] tracking-[0.22em]">METALBOA</span>
            </div>
            <p className="serif mt-8 max-w-md text-paper/80 text-xl">
              Engenharia em aço inox para os ambientes mais exigentes do país.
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
        <a href="#formulario" title="Orçamento" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center border border-[#444] border-r-0">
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
                <h3 className="serif text-3xl mb-8">Solicite um orçamento</h3>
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
              <img src={logoAsset.url} alt="MetalBoa" width={36} height={36} className="h-9 w-9 object-contain invert brightness-200" />
              <span className="font-mono text-[11px] tracking-[0.22em]">METALBOA</span>
            </div>
            <p className="serif mt-8 max-w-md text-paper/80 text-xl">
              Engenharia em aço inox para os ambientes mais exigentes do país.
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
        <a href="#formulario" title="Orçamento" className="bg-[#333333] hover:bg-[#222222] text-white p-3 rounded-l-md shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-transform hover:-translate-x-1 flex items-center justify-center border border-[#444] border-r-0">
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
