"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Play, ArrowRight, ChevronDown, ChevronUp, CirclePlay } from "lucide-react";
import { motion, useInView } from "motion/react";

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#1A1A1A] py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
        <div className="font-bebas text-2xl tracking-wider text-white">OPTCHA</div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-white transition-colors">Início</a>
          <a href="#" className="hover:text-white transition-colors">Sobre</a>
          <a href="#" className="hover:text-white transition-colors">Portifólio</a>
          <a href="#" className="hover:text-white transition-colors">Contatos</a>
        </div>
        <button className="bg-[#F97316] text-[#0A0A0A] font-bold px-6 py-2.5 rounded-full hover:bg-[#e06513] hover:-translate-y-0.5 transition-all duration-300">
          WhatsApp
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-40 pb-24 px-6 max-w-[1200px] mx-auto min-h-[80vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-8">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-bebas text-[96px] md:text-[120px] leading-[0.85] tracking-tight"
          >
            <span className="text-white block">Assessoria</span>
            <span className="text-[#F97316] block">Digital</span>
          </motion.h1>
        </div>
        <div className="md:col-span-4 pb-4">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[#888888] text-base md:text-lg max-w-xs"
          >
            Seu sucesso no digital é nossa prioridade. Posicionamos e promovemos sua marca online.
          </motion.p>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16"
      >
        <button className="flex items-center space-x-4 group">
          <div className="w-12 h-12 rounded-full bg-[#F97316] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play className="w-5 h-5 text-[#0A0A0A] ml-1" fill="currentColor" />
          </div>
          <span className="text-white font-medium group-hover:text-[#F97316] transition-colors">Qual será o próximo grande passo da sua empresa no digital?</span>
        </button>
      </motion.div>
    </section>
  );
};

const MarqueeTicker = () => {
  return (
    <section className="bg-white py-6 overflow-hidden flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center mx-4">
            <span className="font-bebas text-5xl text-[#1A1A1A] tracking-wide">ESTRATÉGIAS</span>
            <span className="text-[#F97316] text-4xl mx-6">⊕</span>
            <span className="font-bebas text-5xl text-[#1A1A1A] tracking-wide">SOLUÇÕES</span>
            <span className="text-[#F97316] text-4xl mx-6">⊕</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const Counter = ({ value, label }: { value: string, label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <div ref={ref} className="flex flex-col">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="font-bebas text-6xl md:text-[80px] text-[#0A0A0A] leading-none"
      >
        {value}
      </motion.span>
      <span className="text-[#888888] text-sm font-medium mt-2 uppercase tracking-wider">{label}</span>
    </div>
  );
};

const AboutStats = () => {
  return (
    <section className="bg-white text-[#0A0A0A] py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <span className="text-[#888888] text-sm font-bold tracking-widest uppercase mb-6 md:mb-0">Sobre a OPTCHA</span>
          <h2 className="text-3xl md:text-[42px] font-bold max-w-2xl leading-tight">
            Assessoria de Posicionamento Digital para empresas que querem ser encontradas, lembradas e escolhidas.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <div className="relative aspect-[1/1.2] rounded-xl overflow-hidden group">
            <Image src="https://picsum.photos/seed/car/600/720" alt="Sport car" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="relative aspect-[1/1.2] rounded-xl overflow-hidden group">
            <Image src="https://picsum.photos/seed/statue/600/720" alt="Marble bust" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="relative aspect-[1/1.2] rounded-xl overflow-hidden group">
            <Image src="https://picsum.photos/seed/abstract/600/720" alt="Abstract" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-[#E5E5E5]">
          <div className="md:px-8 first:pl-0"><Counter value="7" label="Anos de experiência" /></div>
          <div className="md:px-8"><Counter value="120+" label="Projetos entregues" /></div>
          <div className="md:px-8"><Counter value="37%" label="Alcance nacional" /></div>
          <div className="md:px-8 last:pr-0"><Counter value="4" label="Soluções digitais" /></div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const services = [
    { num: "01", title: "Sites e Sistemas", desc: "Criamos sites profissionais e sistemas personalizados que representam a sua marca com autoridade. Do layout à funcionalidade, cada detalhe é pensado para gerar confiança, engajamento e conversão. Sua empresa merece uma vitrine digital à altura do que ela entrega." },
    { num: "02", title: "Social Media", desc: "Somos especialistas em transformar redes sociais em canais de relacionamento e venda. Criamos conteúdo estratégico, visual e consistente que conecta a sua marca ao seu público — gerando presença, autoridade e resultados reais no Instagram, Facebook e além." },
    { num: "03", title: "Tráfego Pago", desc: "Investir em anúncios sem estratégia é jogar dinheiro fora. Na OPTCHA, gerenciamos campanhas no Meta Ads e Google Ads com foco em performance: mais visibilidade, mais cliques e mais clientes chegando até você pelo menor custo possível." },
    { num: "04", title: "Google Meu Negócio", desc: "Ser encontrado no Google por quem está perto de você é uma das formas mais poderosas de gerar clientes. Otimizamos e gerenciamos o perfil do seu negócio para que sua empresa apareça nas primeiras posições quando alguém procurar o que você oferece." }
  ];

  return (
    <section className="bg-[#111111] py-32 px-6 relative overflow-hidden z-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none -z-10">
        <span className="font-bebas text-[150px] md:text-[220px] text-[#1A1A1A] leading-none whitespace-nowrap select-none">RESULTADOS</span>
      </div>

      <div className="max-w-[1200px] mx-auto">
        <span className="text-[#888888] text-sm font-bold tracking-widest uppercase block mb-6">O que fazemos pela sua marca</span>
        <h2 className="text-white text-4xl md:text-[40px] font-bold max-w-[500px] leading-tight mb-16">
          Soluções completas para posicionar, atrair e converter no digital.
        </h2>

        <div className="flex flex-col">
          {services.map((srv, idx) => (
            <div key={idx} className="border-t border-[#2A2A2A] last:border-b">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-8 md:space-x-16">
                  <span className="text-[#F97316] font-bebas text-3xl md:text-4xl">{srv.num}</span>
                  <span className="text-white font-bold text-2xl md:text-3xl group-hover:text-[#F97316] transition-colors">{srv.title}</span>
                </div>
                <div className={`transform transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-6 h-6 text-[#888888]" />
                </div>
              </button>
              <motion.div 
                initial={false}
                animate={{ height: openIndex === idx ? "auto" : 0, opacity: openIndex === idx ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="text-[#888888] pb-8 pl-[88px] md:pl-[112px] max-w-2xl text-lg">
                  {srv.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => {
  return (
    <section className="bg-[#0D0D0D] py-24 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-[#1A1A1A]">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#F97316 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <Image src="https://picsum.photos/seed/case/800/600" alt="Case study visual" fill className="object-cover mix-blend-overlay opacity-80" />
        </div>
        
        <div className="bg-white rounded-2xl p-10 md:p-12 shadow-2xl relative md:-ml-20 z-10">
          <h3 className="text-[#0A0A0A] text-4xl font-bold mb-8">Projeto Europa</h3>
          
          <div className="space-y-6 mb-10">
            <div className="flex justify-between border-b border-gray-200 pb-4">
              <span className="text-[#888888] font-medium">Categoria</span>
              <span className="text-[#0A0A0A] font-bold">Desenvolvimento Web</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-4">
              <span className="text-[#888888] font-medium">Data</span>
              <span className="text-[#0A0A0A] font-bold">Out 2024</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-4">
              <span className="text-[#888888] font-medium">Agência</span>
              <span className="text-[#0A0A0A] font-bold">OPTCHA</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-4">
              <span className="text-[#888888] font-medium">Tempo de Projeto</span>
              <span className="text-[#0A0A0A] font-bold">3 Meses</span>
            </div>
          </div>
          
          <button className="bg-[#F97316] text-[#0A0A0A] font-bold px-8 py-3 rounded-full hover:bg-[#e06513] hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2">
            <span>Ver Caso</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Logos = () => {
  return (
    <section className="bg-white py-16 px-6 border-y border-gray-100">
      <div className="max-w-[1200px] mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale">
        <div className="font-bebas text-3xl tracking-widest">ELECTRODE</div>
        <div className="w-12 h-12 border-4 border-current rotate-45"></div>
        <div className="font-bebas text-3xl tracking-widest">BURGER</div>
        <div className="w-12 h-12 bg-current" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}></div>
        <div className="font-bebas text-3xl tracking-widest">INTERIOR</div>
      </div>
    </section>
  );
};

const Team = () => {
  const team = [
    { name: "James Brown", role: "Desenvolvedor", img: "https://picsum.photos/seed/james/400/500" },
    { name: "Jack Cooper", role: "Designer UI", img: "https://picsum.photos/seed/jack/400/400" },
    { name: "Daniel Thompson", role: "Diretor Criativo", img: "https://picsum.photos/seed/daniel/400/450" },
    { name: "Noah Brown", role: "Diretor de Arte", img: "https://picsum.photos/seed/noah/400/550" }
  ];

  return (
    <section className="bg-white text-[#0A0A0A] py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <span className="text-[#888888] text-sm font-bold tracking-widest uppercase block mb-6">Nossa Equipe</span>
        <h2 className="text-3xl md:text-4xl font-bold max-w-[500px] leading-tight mb-16">
          Somos profissionais apaixonados por impulsionar marcas no digital
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16 items-end">
          {team.map((member, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:-translate-y-12' : ''}`}>
              <div className="relative w-full rounded-xl overflow-hidden mb-6 group" style={{ aspectRatio: idx === 1 ? '1/1' : idx === 3 ? '3/4' : '4/5' }}>
                <Image src={member.img} alt={member.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale hover:grayscale-0" />
              </div>
              <h4 className="text-xl font-bold">{member.name}</h4>
              <p className="text-[#888888] font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MarqueeBanner = () => {
  return (
    <section className="bg-[#FFCC00] py-8 overflow-hidden flex flex-col justify-center space-y-2">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="font-dm italic font-bold text-3xl text-[#0A0A0A] mx-4">
            soluções criativas para marcas modernas →
          </span>
        ))}
      </div>
      <div className="flex whitespace-nowrap animate-marquee-reverse">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="font-dm italic font-bold text-3xl text-[#0A0A0A] mx-4">
            ← soluções criativas para marcas modernas
          </span>
        ))}
      </div>
    </section>
  );
};

const Testimonial = () => {
  return (
    <section className="bg-[#111111] py-24 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[#F97316] text-6xl font-serif leading-none block mb-6">"</span>
          <p className="text-white text-2xl md:text-3xl font-medium leading-relaxed mb-10">
            A OPTCHA mudou completamente a forma como as pessoas nos encontram. Depois da gestão do Google Meu Negócio e do Social Media, nosso movimento aumentou visivelmente.
          </p>
          <div className="mb-10">
            <h4 className="text-white font-bold text-lg">Rosivania</h4>
            <p className="text-[#888888]">Divino Sabor Bar e Restaurante</p>
          </div>
          <button className="flex items-center space-x-3 group bg-[#1A1A1A] hover:bg-[#222] pr-6 rounded-full transition-colors">
            <div className="w-12 h-12 rounded-full bg-[#F97316] flex items-center justify-center">
              <Play className="w-5 h-5 text-[#0A0A0A] ml-1" fill="currentColor" />
            </div>
            <span className="text-white font-medium">Ver depoimento</span>
          </button>
        </div>
        <div className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden">
          <Image src="https://picsum.photos/seed/testimonial/800/800" alt="Client" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
};

const CTAFinal = () => {
  return (
    <section className="bg-[#1A1A1A] py-32 px-6 relative overflow-hidden">
      {/* Geometric background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 mix-blend-overlay pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-emerald-500 rotate-45"></div>
        <div className="absolute bottom-10 right-40 w-80 h-80 bg-blue-500 rounded-full"></div>
      </div>
      
      <div className="max-w-[1200px] mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        <h2 className="font-bebas text-5xl md:text-[72px] text-white leading-[0.9] max-w-2xl">
          Pronto para posicionar sua marca no digital?
        </h2>
        <button className="bg-[#F97316] text-[#0A0A0A] font-bold px-10 py-4 rounded-full text-lg hover:bg-[#e06513] hover:-translate-y-1 transition-all duration-300 whitespace-nowrap">
          WhatsApp
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-10 px-6 border-t border-[#1A1A1A]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="font-bebas text-3xl tracking-wider text-white mb-6">OPTCHA</div>
            <p className="text-[#888888] text-sm leading-relaxed mb-6">
              A OPTCHA nasceu da crença de que toda empresa, independente do tamanho, merece uma presença digital forte, estratégica e que converte.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center hover:border-[#F97316] hover:text-[#F97316] transition-colors cursor-pointer">In</div>
              <div className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center hover:border-[#F97316] hover:text-[#F97316] transition-colors cursor-pointer">Tw</div>
              <div className="w-10 h-10 rounded-full border border-[#333] flex items-center justify-center hover:border-[#F97316] hover:text-[#F97316] transition-colors cursor-pointer">Ig</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Navegação</h4>
            <ul className="space-y-3 text-[#888888] text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Portifólio</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Serviços</h4>
            <ul className="space-y-3 text-[#888888] text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sites e Sistemas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Social Media</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tráfego Pago</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Google Meu Negócio</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-3 text-[#888888] text-sm">
              <li>São Paulo — SP</li>
              <li>Brasil</li>
              <li><a href="mailto:optchabrasil@gmail.com" className="hover:text-[#F97316] transition-colors">optchabrasil@gmail.com</a></li>
              <li>+55 (11) 9 2141-4523</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#1F1F1F] pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#666666]">
          <p>© OPTCHA 2026. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0">Desenvolvido com ❤ por OPTCHA</p>
        </div>
      </div>
    </footer>
  );
};

const ThumbnailStrip = () => {
  return (
    <div className="bg-[#0A0A0A] py-6 px-6 overflow-hidden border-t border-[#1A1A1A]">
      <div className="flex justify-center gap-4 max-w-[1200px] mx-auto">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="relative w-[150px] h-[100px] rounded-lg overflow-hidden group cursor-pointer shrink-0">
            <Image src={`https://picsum.photos/seed/thumb${i}/300/200`} alt={`Project ${i}`} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] font-dm selection:bg-[#F97316] selection:text-white">
      <Navbar />
      <Hero />
      <MarqueeTicker />
      <AboutStats />
      <Services />
      <CaseStudies />
      <Logos />
      <Team />
      <MarqueeBanner />
      <Testimonial />
      <CTAFinal />
      <Footer />
      <ThumbnailStrip />
    </main>
  );
}
