import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buildPublicPageMetadata } from "@/domain/page-metadata";
import { buildBreadcrumbJsonLd } from "@/domain/jsonld";

const pages = [
  [
    "essencias-aromaticas",
    "Essências aromáticas em Suzano",
    "Encontre fragrâncias para projetos de velas, sabonetes e aromatizadores. A escolha depende da aplicação e da compatibilidade indicada pelo fabricante.",
    "categoria=essencias-aromaticas",
    "Quais essências devo escolher?",
    "Consulte a loja sobre a aplicação pretendida e a disponibilidade de fragrâncias."
  ],
  [
    "materiais-para-velas",
    "Materiais para velas artesanais em Suzano",
    "A loja trabalha com ceras vegetais, pavios, essências e recipientes para projetos artesanais.",
    "uso=Velas",
    "Onde comprar cera e pavios em Suzano?",
    "Consulte o catálogo da Loja Artes em Aroma e confirme os itens disponíveis antes da visita."
  ],
  [
    "materiais-para-sabonetes",
    "Materiais para sabonetes artesanais em Suzano",
    "Conheça opções de bases glicerinadas, moldes, essências adequadas à saboaria e embalagens.",
    "uso=Sabonetes",
    "A loja vende base glicerinada?",
    "A base glicerinada faz parte da linha de materiais da loja. Consulte as opções e o estoque."
  ],
  [
    "materiais-para-aromatizadores",
    "Materiais para aromatizadores em Suzano",
    "Conheça a linha de essências, bases, frascos e acessórios para difusores e aromatizadores.",
    "uso=Aromatizadores",
    "Onde encontrar frascos para difusores?",
    "Consulte os modelos no catálogo ou diretamente com a loja."
  ],
  [
    "frascos-e-embalagens",
    "Frascos e embalagens artesanais em Suzano",
    "A loja oferece frascos, potes e acessórios para apresentação de produtos aromáticos e artesanais.",
    "categoria=frascos-potes-acessorios",
    "Posso consultar modelos de embalagens antes de visitar?",
    "Sim, consulte o catálogo e confirme modelos e quantidades pelo WhatsApp."
  ],
  [
    "encomendas-personalizadas",
    "Lembrancinhas e encomendas artesanais em Suzano",
    "Consulte encomendas de sabonetes, velas, aromatizadores e perfumes artesanais para presentes e ocasiões especiais.",
    "",
    "Como solicitar uma encomenda?",
    "Informe a ocasião, quantidade e prazo desejado pelo WhatsApp. A loja confirma as possibilidades e condições."
  ]
];
type Props = { params: Promise<{ segmento: string }> };
export function generateStaticParams() { return pages.map(([segmento]) => ({ segmento })); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
 const {segmento}=await params;
 const page=pages.find(p=>p[0]===segmento);
 if(!page) return { title: "Página não encontrada", robots: { index: false, follow: false } };
 const [slug,title,description]=page;
 return buildPublicPageMetadata({title, description, path: "/"+slug});
}
export default async function SegmentPage({params}: Props) {
 const {segmento}=await params;
 const page=pages.find(p=>p[0]===segmento);
 if(!page) notFound();
 const [slug,title,description,filter,question,answer]=page;
 const breadcrumbJsonLd = buildBreadcrumbJsonLd([{name:"Início",path:"/"},{name:title,path:"/"+slug}]);
 return <div className="flex min-h-screen flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd)}}/><Header/><main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
 <nav aria-label="Breadcrumb" className="mb-6 text-sm"><Link href="/">Início</Link> / {title}</nav>
 <section className="rounded-3xl border border-dourado/30 bg-creme p-6 sm:p-10">
 <h1 className="font-serif text-4xl font-semibold">{title}</h1>
 <p className="mt-4 leading-relaxed">{description}</p>
 <p className="mt-4">Loja Artes em Aroma — Rua Rui Barbosa, 310, Vila Costa, Suzano/SP. Consulte disponibilidade, preços e condições de retirada ou entrega.</p>
 <div className="mt-6 flex flex-wrap gap-3">{filter && <Link className="rounded-xl border border-oliva px-5 py-3" href={"/produtos?"+filter}>Consultar catálogo</Link>}<a className="rounded-xl bg-oliva px-5 py-3 text-brancoQuente" href="https://wa.me/5511910771820" rel="noopener noreferrer" target="_blank">Consultar pelo WhatsApp</a><Link className="rounded-xl border border-oliva px-5 py-3" href="/contato">Como chegar</Link></div>
 </section><section className="mt-10"><h2 className="font-serif text-2xl font-semibold">Dúvidas frequentes</h2><h3 className="mt-4 font-semibold">{question}</h3><p className="mt-2">{answer}</p></section>
 <section className="mt-10"><h2 className="font-serif text-2xl font-semibold">Conheça também</h2><ul className="mt-4 space-y-2">{pages.filter(p=>p[0]!==segmento).map(p=><li key={p[0]}><Link className="underline" href={"/"+p[0]}>{p[1]}</Link></li>)}</ul><Link className="mt-4 inline-block underline" href="/guias">Guias de escolha de materiais</Link></section>
 </main><Footer/></div>;
}
