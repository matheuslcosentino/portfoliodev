import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import agropecuariaKike from "@/assets/projects/agropecuaria-kike.jpg";
import anaElisaMamfrim from "@/assets/projects/ana-elisa-mamfrim.jpg";
import anailde from "@/assets/projects/anailde.jpg";
import anjosEstetica from "@/assets/projects/anjos-estetica.jpg";
import assadaoLichesky from "@/assets/projects/assadao-lichesky.jpg";
import autoEletricaBras from "@/assets/projects/auto-eletrica-bras.jpg";
import barbeariaMoraes from "@/assets/projects/barbearia-moraes.jpg";
import dnGessoEletrica from "@/assets/projects/dn-gesso-eletrica.jpg";
import draAline from "@/assets/projects/dra-aline.jpg";
import edilene from "@/assets/projects/edilene.jpg";
import elaineSuarez from "@/assets/projects/elaine-suarez.jpg";
import eletrotec from "@/assets/projects/eletrotec.jpg";
import estudioNailJoice from "@/assets/projects/estudio-nail-joice.jpg";
import faceClinic from "@/assets/projects/face-clinic.jpg";
import fisiorun from "@/assets/projects/fisiorun.jpg";
import glauciaFerreiraPodologia from "@/assets/projects/glaucia-ferreira-podologia.jpg";
import harbsPodasJardinagem from "@/assets/projects/harbs-podas-jardinagem.jpg";
import jardinagemSenem from "@/assets/projects/jardinagem-senem.jpg";
import jetflixTattoo from "@/assets/projects/jetflix-tattoo.jpg";
import jraMultimarcas from "@/assets/projects/jra-multimarcas.jpg";
import kairosPinturas from "@/assets/projects/kairos-pinturas.jpg";
import kleberLabbati from "@/assets/projects/kleber-labbati.jpg";
import liderPetsAgropet from "@/assets/projects/lider-pets-agropet.jpg";
import naveglass from "@/assets/projects/naveglass.jpg";
import ranchoDoColono from "@/assets/projects/rancho-do-colono.jpg";
import reArCondicionado from "@/assets/projects/re-ar-condicionado.jpg";
import sucupira from "@/assets/projects/sucupira.jpg";
import vanessaAlves from "@/assets/projects/vanessa-alves.jpg";
import visualMarketing from "@/assets/projects/visual-marketing.jpg";
import vivianeMedeiros from "@/assets/projects/viviane-medeiros.jpg";
import { cn } from "@/lib/utils";
import { SectionHeading, WhatsAppCta } from "./SectionHeading";

const categories = [
  "Advogados",
  "Agropecuárias",
  "Alimentação",
  "Barbearias",
  "Climatização",
  "Eletrônicos",
  "Estética",
  "Fisioterapia",
  "Gesso e Elétrica",
  "Gráficas",
  "Imobiliário",
  "Jardinagem",
  "Mecânicas",
  "Odontologia",
  "Pintura",
  "Produtos Naturais",
  "Psicólogos",
  "Tatuagem",
  "Terapeutas",
  "Vidraçarias",
] as const;
type Category = (typeof categories)[number];
type Filter = "Todos" | Category;

type Project = {
  name: string;
  category: Category;
  location: string;
  image: string;
  text: string;
  /** Endereço publicado. Sem url, o card aparece sem link. */
  url?: string;
};

// Ordem do carrossel "Todos". Os sites sem `url` ainda aguardam o link publicado.
// Prévia nova: entra no fim do bloco com link (logo antes dos sem `url`), na categoria que combina;
// só cria categoria nova se nenhuma servir.
const projects: Project[] = [
  {
    name: "Grupo Edilene de Melo",
    category: "Imobiliário",
    location: "Penha, SC",
    image: edilene,
    text: "Arquitetura, construção e negócios imobiliários reunidos em um site sofisticado para o litoral catarinense.",
    url: "https://siteedilene.vercel.app",
  },
  {
    name: "Dra. Aline Garcia",
    category: "Estética",
    location: "Navegantes, SC",
    image: draAline,
    text: "Estética avançada e harmonização facial, com tratamentos, avaliações e agendamento pelo WhatsApp.",
    url: "https://sitedralineestetica.vercel.app",
  },
  {
    name: "Agropecuária do Kike",
    category: "Agropecuárias",
    location: "Penha, SC",
    image: agropecuariaKike,
    text: "Pet shop e agropecuária com produtos, entrega todos os dias e pedidos direto pelo WhatsApp.",
    url: "https://agropecuariadokike.vercel.app",
  },
  {
    name: "Rancho do Colono",
    category: "Agropecuárias",
    location: "Penha, SC",
    image: ranchoDoColono,
    text: "Agropecuária com ração, aquarismo, aves e medicamentos veterinários, com delivery e pedidos pelo WhatsApp.",
    url: "https://ranchodocolono.vercel.app",
  },
  {
    name: "JRA Multimarcas",
    category: "Mecânicas",
    location: "Navegantes, SC",
    image: jraMultimarcas,
    text: "Oficina mecânica multimarcas com serviços, pedido de orçamento e agendamento pelo WhatsApp.",
    url: "https://jramultimarcas.vercel.app",
  },
  {
    name: "Visual Marketing & Gráfica",
    category: "Gráficas",
    location: "Penha, SC",
    image: visualMarketing,
    text: "Comunicação visual com vitrine de trabalhos: adesivos, envelopamento, placas e material gráfico.",
    url: "https://graficavisual.vercel.app",
  },
  {
    name: "Face Clinic",
    category: "Odontologia",
    location: "Balneário Piçarras, SC",
    image: faceClinic,
    text: "Clínica odontológica com tratamentos, apresentação do profissional e agendamento de consultas.",
    url: "https://faceclinic.vercel.app",
  },
  {
    name: "Vanessa Alves Advocacia",
    category: "Advogados",
    location: "Navegantes, SC",
    image: vanessaAlves,
    text: "Advocacia em Direito Penal, Família e questões cíveis, com contato direto pelo WhatsApp.",
    url: "https://sitevanessaalvesadv.vercel.app",
  },
  {
    name: "Viviane Medeiros Advocacia",
    category: "Advogados",
    location: "Navegantes, SC",
    image: vivianeMedeiros,
    text: "Direito trabalhista e previdenciário, com áreas de atuação claras e análise do caso pelo WhatsApp.",
    url: "https://advvivianemedeiros.vercel.app",
  },
  {
    name: "Sucupira Poderoso",
    category: "Produtos Naturais",
    location: "Envio para todo o Brasil",
    image: sucupira,
    text: "Página de vendas de suplemento natural, com compra online no cartão ou no PIX.",
    url: "https://sucupirapoderoso.vercel.app",
  },
  {
    name: "Anailde Almeida",
    category: "Terapeutas",
    location: "Atendimento online",
    image: anailde,
    text: "Terapia integrativa online para mulheres, com acolhimento, sigilo e agendamento pelo WhatsApp.",
    url: "https://anailde.vercel.app",
  },
  {
    name: "Auto Elétrica Brás",
    category: "Mecânicas",
    location: "Navegantes, SC",
    image: autoEletricaBras,
    text: "Auto elétrica com baterias, elétrica automotiva, instalação de som e peças, com pedido de orçamento pelo WhatsApp.",
    url: "https://siteautoeletricabras.vercel.app",
  },
  {
    name: "Dra. Ana Elisa Mamfrim Farias",
    category: "Advogados",
    location: "Navegantes, SC",
    image: anaElisaMamfrim,
    text: "Advocacia em Direito Cível, Família, Sucessões e Consumidor, com atendimento personalizado e agendamento pelo WhatsApp.",
    url: "https://siteanaelisamamfrim.vercel.app",
  },
  {
    name: "R&E Ar-Condicionado",
    category: "Climatização",
    location: "Balneário Piçarras, SC",
    image: reArCondicionado,
    text: "Venda, instalação, limpeza, carga de gás e manutenção de ar-condicionado, com pedido de orçamento pelo WhatsApp.",
    url: "https://sitereearcondicionado.vercel.app",
  },
  {
    name: "Naveglass",
    category: "Vidraçarias",
    location: "Navegantes, SC",
    image: naveglass,
    text: "Vidraçaria e esquadrias em alumínio, com box, envidraçamento de sacada, portas e grades sob medida.",
    url: "https://sitenaveglass.vercel.app",
  },
  {
    name: "Jetflix Tattoo",
    category: "Tatuagem",
    location: "Navegantes, SC",
    image: jetflixTattoo,
    text: "Estúdio de tatuagem com estilos variados, trabalhos do tatuador, avaliações do Google e pedido de orçamento.",
    url: "https://sitejetflixtattoo.vercel.app",
  },
  {
    name: "Barbearia Moraes",
    category: "Barbearias",
    location: "Balneário Camboriú, SC",
    image: barbeariaMoraes,
    text: "Barbearia no Centro com serviços, cortes, avaliações do Google e horários de atendimento.",
    url: "https://barbeariamoraes-ten.vercel.app",
  },
  {
    name: "EletroTEC",
    category: "Eletrônicos",
    location: "Balneário Piçarras, SC",
    image: eletrotec,
    text: "Assistência técnica de celulares, notebooks e videogames, com avaliação gratuita pelo WhatsApp.",
    url: "https://eletrotec-phi.vercel.app",
  },
  {
    name: "DN Gesso e Elétrica",
    category: "Gesso e Elétrica",
    location: "Balneário Piçarras, SC",
    image: dnGessoEletrica,
    text: "Forro de gesso e drywall, sancas com iluminação embutida, projeto luminotécnico, instalações elétricas e pintura, com orçamento pelo WhatsApp.",
    url: "https://sitedngessoeeletrica.vercel.app",
  },
  {
    name: "Jardinagem Senem",
    category: "Jardinagem",
    location: "Penha, SC",
    image: jardinagemSenem,
    text: "Preparação de terreno, plantio de grama, flores e arbustos, cuidados com o gramado, meio-fio decorativo e poda de árvores, com atendimento direto pelo WhatsApp.",
    url: "https://sitejardinagemsenem.vercel.app",
  },
  {
    name: "Glaucia Ferreira Podologia",
    category: "Estética",
    location: "Navegantes, SC",
    image: glauciaFerreiraPodologia,
    text: "Podologia preventiva, unhas encravadas, calos, micoses e pé diabético, com agendamento pelo WhatsApp.",
    url: "https://siteglauciaferreirapodologia.vercel.app",
  },
  {
    name: "Harbs Podas & Jardinagem",
    category: "Jardinagem",
    location: "Penha, SC",
    image: harbsPodasJardinagem,
    text: "Poda de árvores, manutenção de jardins, corte de grama e projeto de jardim novo, com orçamento pelo WhatsApp.",
    url: "https://siteharbspodasejardinagem.vercel.app",
  },
  {
    name: "Líder Pets Agropet",
    category: "Agropecuárias",
    location: "Balneário Piçarras, SC",
    image: liderPetsAgropet,
    text: "Pet shop e agropecuária com rações, farmácia veterinária, serviços veterinários, petiscos e acessórios, com contato pelo WhatsApp.",
    url: "https://siteliderpetsagropet.vercel.app",
  },
  {
    name: "Estúdio Nail Designer Joice",
    category: "Estética",
    location: "Balneário Piçarras, SC",
    image: estudioNailJoice,
    text: "Nail designer e instrutora: esmaltação em gel, alongamento, nail art e cursos, com agendamento pelo WhatsApp.",
    url: "https://siteunhasporjoice.vercel.app",
  },
  {
    name: "Assadão Lichesky & Salvador",
    category: "Alimentação",
    location: "Balneário Piçarras, SC",
    image: assadaoLichesky,
    text: "Frango assado, costela, cupim e acompanhamentos, com retirada no local ou delivery e pedido pelo WhatsApp.",
    url: "https://siteassadaolichesky.vercel.app",
  },
  {
    name: "Kairós Especialista em Pinturas",
    category: "Pintura",
    location: "Balneário Piçarras, SC",
    image: kairosPinturas,
    text: "Pintura de áreas internas, áreas externas e portas para casas e espaços comerciais, com orçamento pelo WhatsApp.",
    url: "https://sitekairospinturas.vercel.app",
  },
  {
    name: "Anjos Estética Avançada",
    category: "Estética",
    location: "Navegantes, SC",
    image: anjosEstetica,
    text: "Clínica de estética com tratamentos corporais e faciais, depoimentos e agendamento pelo WhatsApp.",
  },
  {
    name: "FisioRun Espaço de Saúde",
    category: "Fisioterapia",
    location: "Navegantes, SC",
    image: fisiorun,
    text: "Fisioterapia, pilates, osteopatia e assessoria de corrida em um site focado em agendamentos.",
  },
  {
    name: "Dr. Kleber Labbati",
    category: "Psicólogos",
    location: "Navegantes, SC",
    image: kleberLabbati,
    text: "Clínica de psicologia com atendimentos, diferenciais e agendamento de sessões pelo WhatsApp.",
    url: "https://psikleberlabbati.vercel.app",
  },
  {
    name: "Espaço Elaine Suarez",
    category: "Terapeutas",
    location: "Navegantes, SC",
    image: elaineSuarez,
    text: "Terapias integrativas e Reiki, com terapias, cursos e agendamento de sessões.",
  },
];

const filters: Filter[] = ["Todos", ...categories.filter((c) => projects.some((p) => p.category === c))];

export function Portfolio() {
  const [active, setActive] = useState<Filter>("Todos");
  const visible = active === "Todos" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Portfólio"
          title={<>Projetos que colocam marcas no ar.</>}
          description="Cada site é desenhado do zero para o negócio do cliente. Explore por segmento."
        />

        <div
          role="tablist"
          aria-label="Filtrar projetos por segmento"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-auto md:max-w-5xl md:flex-wrap md:justify-center md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {filters.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-all",
                active === c
                  ? "border-transparent bg-gradient-primary text-primary-foreground shadow-elegant"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {active === "Todos" ? (
          <ProjectCarousel items={visible} />
        ) : (
          <div className="mt-14 flex flex-wrap justify-center gap-6">
            {visible.map((p) => (
              <ProjectCard
                key={p.name}
                project={p}
                className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              />
            ))}
          </div>
        )}

        <WhatsAppCta note="Gostou de algum estilo? Mande o nome dele na mensagem." />
      </div>
    </section>
  );
}

function ProjectCarousel({ items }: { items: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="mt-14">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-muted-foreground">
          {items.length} projetos · arraste para o lado
        </p>
        <div className="flex gap-2">
          <CarouselButton label="Projetos anteriores" disabled={!canPrev} onClick={() => scroll(-1)}>
            <ArrowLeft className="size-5" />
          </CarouselButton>
          <CarouselButton label="Próximos projetos" disabled={!canNext} onClick={() => scroll(1)}>
            <ArrowRight className="size-5" />
          </CarouselButton>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        className="-mx-5 -my-4 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 py-4 [scrollbar-width:none] md:-mx-2 md:scroll-px-2 md:px-2 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p) => (
          <ProjectCard
            key={p.name}
            project={p}
            data-card
            className="w-[85%] shrink-0 snap-start sm:w-[60%] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          />
        ))}
      </div>
    </div>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-card transition-all hover:border-transparent hover:bg-gradient-primary hover:text-primary-foreground hover:shadow-elegant disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function ProjectCard({
  project: p,
  className,
  ...rest
}: { project: Project; className?: string } & { "data-card"?: boolean }) {
  const host = p.url ? new URL(p.url).hostname : null;

  const body = (
    <>
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-3">
        <span className="size-2.5 rounded-full bg-primary/30" />
        <span className="size-2.5 rounded-full bg-primary/50" />
        <span className="size-2.5 rounded-full bg-primary/80" />
        {host && (
          <span className="ml-3 truncate text-xs font-medium text-muted-foreground">{host}</span>
        )}
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={p.image}
          alt={`Página inicial do site ${p.name}`}
          width={800}
          height={499}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{p.category}</p>
            <h3 className="mt-2 text-xl font-bold text-foreground">{p.name}</h3>
            <p className="mt-1 text-sm font-medium text-muted-foreground">{p.location}</p>
          </div>
          {p.url && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all group-hover:border-transparent group-hover:bg-gradient-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="size-5" />
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
      </div>
    </>
  );

  const cardClass = cn(
    "group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant",
    className,
  );

  return p.url ? (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir o site ${p.name} em nova aba`}
      className={cardClass}
      {...rest}
    >
      {body}
    </a>
  ) : (
    <article className={cardClass} {...rest}>
      {body}
    </article>
  );
}
