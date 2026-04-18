"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    icon: "📱",
    title: "Social Media",
    desc: "Gestão completa das suas redes sociais com conteúdo estratégico que engaja e converte.",
  },
  {
    icon: "🎯",
    title: "Tráfego Pago",
    desc: "Campanhas de Google Ads, Meta Ads e TikTok Ads com foco em ROI máximo para seu negócio.",
  },
  {
    icon: "✨",
    title: "Branding",
    desc: "Construímos identidades visuais memoráveis que posicionam sua marca no mercado.",
  },
  {
    icon: "📈",
    title: "SEO & Conteúdo",
    desc: "Estratégias de conteúdo e otimização para motores de busca que geram tráfego orgânico qualificado.",
  },
  {
    icon: "🎨",
    title: "Criação de Sites",
    desc: "Sites modernos, responsivos e otimizados para conversão — do design ao deploy.",
  },
  {
    icon: "📊",
    title: "Relatórios & Analytics",
    desc: "Dashboards personalizados com métricas que importam para o crescimento do seu negócio.",
  },
];

const results = [
  { number: "+150", label: "Clientes Atendidos" },
  { number: "3x", label: "Retorno Médio em Ads" },
  { number: "+2M", label: "Impressões Geradas" },
  { number: "98%", label: "Taxa de Satisfação" },
];

const testimonials = [
  {
    name: "Ana Beatriz",
    role: "CEO, Loja Bloom",
    text: "A Sayo transformou completamente nossa presença digital. Em 3 meses triplicamos nossas vendas pelo Instagram.",
    avatar: "AB",
  },
  {
    name: "Carlos Mendes",
    role: "Fundador, Studio CM",
    text: "Profissionalismo e criatividade em um nível que eu nunca tinha visto. Resultado real, não promessa.",
    avatar: "CM",
  },
  {
    name: "Fernanda Lima",
    role: "Diretora, Clínica Vitalité",
    text: "Nossas consultas aumentaram 200% depois que a Sayo assumiu o tráfego pago. Incrível.",
    avatar: "FL",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Image src="/logo-white.png" alt="Sayo" width={160} height={160} className="object-contain h-16 w-16" />
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#resultados" className="hover:text-white transition-colors">Resultados</a>
            <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a>
            <a href="#contato" className="gradient-bg text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
              Falar com a Sayo
            </a>
          </div>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden glass border-t border-white/10 px-6 py-4 flex flex-col gap-4 text-sm text-gray-300">
            <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
            <a href="#resultados" onClick={() => setMenuOpen(false)}>Resultados</a>
            <a href="#depoimentos" onClick={() => setMenuOpen(false)}>Depoimentos</a>
            <a href="#contato" onClick={() => setMenuOpen(false)} className="gradient-bg text-white px-5 py-2 rounded-full text-center font-semibold">
              Falar com a Sayo
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #6B5CE7, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #E040FB, transparent)" }} />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="float inline-block mb-8">
            <Image src="/logo-white.png" alt="Sayo" width={220} height={220} className="object-contain mx-auto" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Sua marca merece{" "}
            <span className="gradient-text">brilhar</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Somos uma agência de marketing digital que transforma negócios com estratégia, criatividade e resultados reais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contato"
              className="gradient-bg text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity pulse-glow inline-block">
              Quero crescer agora →
            </a>
            <a href="#servicos"
              className="gradient-border text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/5 transition-colors inline-block">
              Ver serviços
            </a>
          </div>
        </div>
      </section>

      {/* RESULTS STRIP */}
      <section id="resultados" className="py-16 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {results.map((r) => (
            <div key={r.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{r.number}</div>
              <div className="text-gray-400 text-sm">{r.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold gradient-text uppercase tracking-widest mb-3">O que fazemos</p>
          <h2 className="text-4xl md:text-5xl font-bold">Serviços que <span className="gradient-text">geram resultados</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title}
              className="glass rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1 group">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold gradient-text uppercase tracking-widest mb-3">Quem somos</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Mais que uma agência,{" "}
              <span className="gradient-text">seu parceiro de crescimento</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              A Sayo nasceu da paixão por conectar marcas às pessoas certas. Unimos estratégia data-driven com criatividade autêntica para entregar campanhas que realmente movem o ponteiro.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Nossa equipe multidisciplinar trabalha como uma extensão do seu time — ágil, transparente e obcecada por resultados.
            </p>
          </div>
          <div className="relative">
            <div className="glass rounded-3xl p-10 text-center pulse-glow">
              <Image src="/logo-white.png" alt="Sayo" width={200} height={200} className="object-contain mx-auto mb-6" />
              <p className="gradient-text font-semibold text-lg">Agencia de Marketing</p>
              <p className="text-gray-500 text-sm mt-2">Estratégia · Criatividade · Resultado</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="depoimentos" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold gradient-text uppercase tracking-widest mb-3">Depoimentos</p>
          <h2 className="text-4xl md:text-5xl font-bold">O que nossos <span className="gradient-text">clientes dizem</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-8">
              <p className="text-gray-300 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ background: "radial-gradient(ellipse at center, #6B5CE7 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold gradient-text uppercase tracking-widest mb-3">Contato</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Vamos criar algo <span className="gradient-text">incrível</span>?</h2>
          <p className="text-gray-400 mb-10">Preencha o formulário e nossa equipe entra em contato em até 24h.</p>
          <form
            className="glass rounded-2xl p-8 text-left flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Mensagem enviada! Entraremos em contato em breve. 🚀");
              setFormData({ name: "", email: "", message: "" });
            }}
          >
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Nome</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Seu nome completo"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">E-mail</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Mensagem</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Conte sobre seu negócio e o que você precisa..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="gradient-bg text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity mt-2"
            >
              Enviar mensagem →
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <Image src="/logo-white.png" alt="Sayo" width={100} height={100} className="object-contain h-14 w-14" />
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} Sayo Agencia de Marketing. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#contato" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
