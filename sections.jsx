// sections.jsx — Douce Pâtisserie page sections

const WA_NUMBER = "556492155118"; // +55 64 9215-5118
const WA_LINK = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg || "Olá! Vim pelo site da Douce Pâtisserie e gostaria de fazer uma encomenda 💗")}`;
const IG_BIZ = "https://instagram.com/doucepatisseriecn";
const IG_PERSONAL = "https://instagram.com/teresapandrade";

const MENU = [
  { cat: "Bolos de Pote", name: "Brigadeiro Belga", desc: "Camadas de bolo de chocolate, brigadeiro de chocolate belga e ganache aveludada.", price: "R$ 18", tone: "rose", tag: "doces" },
  { cat: "Bolos de Pote", name: "Ninho com Nutella", desc: "Bolo branco, creme de leite Ninho e Nutella, com confete crocante.", price: "R$ 20", tone: "nude", tag: "doces" },
  { cat: "Copos da Felicidade", name: "Morango do Amor", desc: "Morangos frescos, mousse de baunilha bourbon e crumble de biscoito amanteigado.", price: "R$ 22", tone: "rose", tag: "copos" },
  { cat: "Copos da Felicidade", name: "Pistache & Framboesa", desc: "Camadas de creme de pistache, geleia de framboesa e biscoito de amêndoas.", price: "R$ 26", tone: "ink", tag: "copos" },
  { cat: "Caixa de Docinhos", name: "Caixa Petit · 12 un.", desc: "Seleção curada de brigadeiros gourmet — pistache, ferrero, beijo, café e mais.", price: "R$ 58", tone: "nude", tag: "caixas" },
  { cat: "Caixa de Docinhos", name: "Caixa Grand · 24 un.", desc: "Para presentear com elegância: caixa rosé com fita de cetim e 8 sabores assinatura.", price: "R$ 112", tone: "rose", tag: "caixas" },
  { cat: "Docinhos Finos", name: "Macaron Maison", desc: "Conchas crocantes com recheio cremoso. Sabores rotativos da semana.", price: "R$ 8 / un", tone: "rose", tag: "doces" },
  { cat: "Encomenda", name: "Bolo de Aniversário", desc: "Bolos sob medida — 1 a 4 andares, sabores e decoração personalizados.", price: "Sob consulta", tone: "ink", tag: "encomenda" },
  { cat: "Encomenda", name: "Mesa de Doces", desc: "Curadoria completa para casamentos, batizados e celebrações.", price: "Sob consulta", tone: "nude", tag: "encomenda" },
];

const CATEGORIES = ["Tudo", "Doces", "Copos", "Caixas", "Encomenda"];
const CAT_MAP = { "Tudo": null, "Doces": "doces", "Copos": "copos", "Caixas": "caixas", "Encomenda": "encomenda" };

const FAQ = [
  { q: "Com quanta antecedência preciso encomendar?", a: "Para bolos de pote, copos e caixas, peço pelo menos 48h de antecedência. Bolos de aniversário e mesas de doces precisam de 7 a 15 dias, dependendo do tamanho e da decoração — vamos conversar para garantir o melhor resultado para o seu dia." },
  { q: "Vocês entregam em Caldas Novas?", a: "Sim! Faço entregas em toda Caldas Novas. A taxa varia conforme o bairro e é combinada no momento do pedido. Também é possível retirar comigo, sem custo." },
  { q: "Como funciona o pagamento?", a: "Aceito Pix (com 5% de desconto), transferência e cartão via link. Para encomendas de festa, peço um sinal de 50% para confirmar a data e o restante até dois dias antes da entrega." },
  { q: "Posso pedir sabores personalizados?", a: "Adoro receber pedidos especiais! Conta o que você imagina (sabores, restrições, tema da festa) e eu monto uma proposta única. Trabalho também com opções sem lactose e sem glúten mediante combinação prévia." },
  { q: "Vocês fazem provas degustativas?", a: "Sim, para mesas de doces de casamento e eventos a partir de 100 pessoas. A degustação é agendada e o valor é descontado caso o pedido seja fechado comigo." },
];

// ────────── NAV ──────────
function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <span className="script">Douce</span>
          <span className="label">Pâtisserie</span>
        </a>
        <div className="nav-links">
          <a href="#sobre">Sobre</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#galeria">Galeria</a>
          <a href="#faq">FAQ</a>
          <a href="#contato">Contato</a>
        </div>
        <a href={WA_LINK()} target="_blank" rel="noopener" className="nav-cta">Encomendar</a>
      </div>
    </nav>
  );
}

// ────────── PLACEHOLDER ──────────
function Placeholder({ label, tone }) {
  const cls = tone === "nude" ? "ph tone-nude" : tone === "ink" ? "ph tone-ink" : "ph";
  return (
    <div className={cls}>
      <span className="ph-label">{label}</span>
    </div>
  );
}

// ────────── HERO ──────────
function Hero({ style }) {
  if (style === "split") {
    return (
      <section className="hero" data-style="split" id="top">
        <div className="container hero-inner">
          <div>
            <div className="label" style={{marginBottom: 18}}>Caldas Novas · Goiás</div>
            <div className="hero-script">Douce</div>
            <div className="hero-sub">Pâtisserie</div>
            <p className="hero-tag">Pequenos prazeres feitos à mão — para os dias em que <em>tudo</em> precisa de açúcar.</p>
            <div className="hero-ctas">
              <a href="#cardapio" className="btn btn-primary">Ver o Cardápio <span className="arrow">→</span></a>
              <a href={WA_LINK()} target="_blank" rel="noopener" className="btn btn-ghost">Encomendar pelo WhatsApp</a>
            </div>
          </div>
          <div className="hero-figure">
            <Placeholder label="foto principal · bolo de pote" tone="rose" />
          </div>
        </div>
      </section>
    );
  }
  if (style === "minimal") {
    return (
      <section className="hero" data-style="minimal" id="top">
        <div className="container hero-inner">
          <div className="hero-sub">Confeitaria Artesanal · Caldas Novas</div>
          <h1 className="hero-script">Pequenas <em>douceurs</em><br/>para grandes momentos.</h1>
          <p className="hero-tag">Bolos, copos e caixas feitos à mão por Teresa Andrade — confeiteira formada pelo IGA, com formação portuguesa e coração doce.</p>
          <div className="hero-ctas">
            <a href="#cardapio" className="btn btn-primary">Ver o Cardápio <span className="arrow">→</span></a>
            <a href={WA_LINK()} target="_blank" rel="noopener" className="btn btn-ghost">Encomendar</a>
          </div>
        </div>
      </section>
    );
  }
  // center (default)
  return (
    <section className="hero" data-style="center" id="top">
      <div className="container hero-inner">
        <div className="label" style={{marginBottom: 20, letterSpacing: "0.4em"}}>Confeitaria Artesanal · Caldas Novas — GO</div>
        <div className="hero-script">Douce</div>
        <div className="hero-sub">Pâtisserie</div>
        <span className="hero-line"></span>
        <p className="hero-tag">Pequenos prazeres feitos à mão — porque cada doce merece um pouco de poesia.</p>
        <div className="hero-ctas">
          <a href="#cardapio" className="btn btn-primary">Ver o Cardápio <span className="arrow">→</span></a>
          <a href={WA_LINK()} target="_blank" rel="noopener" className="btn btn-ghost">Falar no WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

// ────────── SOBRE ──────────
function Sobre() {
  return (
    <section className="about" id="sobre">
      <div className="container about-grid">
        <div className="about-portrait">
          <Placeholder label="retrato · Teresa" tone="nude" />
        </div>
        <div className="about-body">
          <span className="label">A confeiteira</span>
          <h2>Prazer, sou a <em>Teresa</em>.</h2>
          <span className="ddash"></span>
          <p>Portuguesa de origem, brasileira de coração há dez anos. Encontrei na confeitaria o lugar onde minhas duas casas se encontram — a delicadeza da <span className="highlight">pâtisserie francesa</span> que aprendi na escola, e o calor das mesas brasileiras que me acolheram.</p>
          <p>Em 2022 entrei no <span className="highlight">IGA, em Belo Horizonte</span>, onde passei dois anos imersa na técnica clássica. Depois, levei o que aprendi para a cozinha de um buffet e para a confeitaria de um hotel — dois lugares que me ensinaram disciplina, ritmo e, principalmente, amor pelos detalhes.</p>
          <p>A Douce nasce desse caminho. É um espaço para cuidar dos dias com pequenas doçuras — feitas com ingredientes honestos, técnica viva e uma vontade enorme de adoçar Caldas Novas.</p>

          <div className="about-sig">Teresa</div>
          <div className="label">Chef Pâtissière · 22 anos</div>

          <div className="about-stats">
            <div className="about-stat">
              <div className="num">2</div>
              <div className="lbl">Anos no IGA</div>
            </div>
            <div className="about-stat">
              <div className="num">10</div>
              <div className="lbl">Anos no Brasil</div>
            </div>
            <div className="about-stat">
              <div className="num">∞</div>
              <div className="lbl">Doces no coração</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ────────── CARDÁPIO ──────────
function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card-figure"><Placeholder label={item.name} tone={item.tone} /></div>
      <div className="menu-card-body">
        <div className="menu-card-cat">{item.cat}</div>
        <h3>{item.name}</h3>
        <p className="menu-card-desc">{item.desc}</p>
        <div className="menu-card-foot">
          <span className="menu-card-price">{item.price}</span>
          <a href={WA_LINK(`Olá! Tenho interesse em encomendar: ${item.name}`)} target="_blank" rel="noopener" className="menu-card-wa">
            Encomendar →
          </a>
        </div>
      </div>
    </article>
  );
}

function MenuList({ items }) {
  return (
    <div className="menu-list">
      {items.map((item, i) => (
        <div className="menu-list-item" key={i}>
          <div className="menu-list-thumb"><Placeholder label={item.name.split(" ")[0]} tone={item.tone} /></div>
          <div className="menu-list-body">
            <div className="menu-card-cat">{item.cat}</div>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
          </div>
          <div className="menu-list-right">
            <span className="menu-card-price">{item.price}</span>
            <a href={WA_LINK(`Olá! Tenho interesse em encomendar: ${item.name}`)} target="_blank" rel="noopener" className="menu-card-wa">Encomendar →</a>
          </div>
        </div>
      ))}
    </div>
  );
}

function MenuCarousel({ items }) {
  const ref = React.useRef(null);
  const scroll = (dir) => {
    const el = ref.current; if (!el) return;
    el.scrollBy({ left: dir * 388, behavior: "smooth" });
  };
  return (
    <div className="menu-carousel-wrap">
      <button className="menu-nav prev" onClick={() => scroll(-1)} aria-label="Anterior">‹</button>
      <button className="menu-nav next" onClick={() => scroll(1)} aria-label="Próximo">›</button>
      <div className="menu-carousel" ref={ref}>
        {items.map((item, i) => <MenuCard item={item} key={i} />)}
      </div>
    </div>
  );
}

function Cardapio({ layout }) {
  const [active, setActive] = React.useState("Tudo");
  const filter = CAT_MAP[active];
  const items = filter ? MENU.filter(m => m.tag === filter) : MENU;

  return (
    <section id="cardapio">
      <div className="container">
        <div className="section-head">
          <span className="label">O cardápio</span>
          <h2>Feitos com <em>amor</em>, um a um.</h2>
          <p className="lede">Tudo é produzido sob encomenda — para garantir frescor, técnica e aquele toque de carinho que faz a diferença.</p>
        </div>

        <div className="menu-filters">
          {CATEGORIES.map(c => (
            <button key={c} className="menu-filter" data-active={active === c} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>

        {layout === "list" && <MenuList items={items} />}
        {layout === "carousel" && <MenuCarousel items={items} />}
        {layout !== "list" && layout !== "carousel" && (
          <div className="menu-grid">{items.map((item, i) => <MenuCard item={item} key={i} />)}</div>
        )}
      </div>
    </section>
  );
}

// ────────── GALERIA ──────────
function Galeria() {
  const cells = [
    { label: "bolo de andar", tone: "rose" },
    { label: "macaron", tone: "nude" },
    { label: "copo da felicidade", tone: "rose" },
    { label: "caixa rosé", tone: "ink" },
    { label: "brigadeiros", tone: "nude" },
    { label: "mesa de doces", tone: "rose" },
    { label: "bolo de pote — destaque", tone: "ink" },
    { label: "morango do amor", tone: "rose" },
  ];
  return (
    <section className="gallery" id="galeria">
      <div className="container">
        <div className="section-head">
          <span className="label">Galeria · @doucepatisseriecn</span>
          <h2>Um pouco do que <em>fazemos</em>.</h2>
        </div>
        <div className="gallery-grid">
          {cells.map((c, i) => (
            <div className="gallery-cell" key={i}><Placeholder label={c.label} tone={c.tone} /></div>
          ))}
        </div>
        <div className="gallery-cta">
          <a href={IG_BIZ} target="_blank" rel="noopener" className="btn btn-ghost">Seguir no Instagram <span className="arrow">→</span></a>
        </div>
      </div>
    </section>
  );
}

// ────────── FAQ ──────────
function Faq() {
  const [open, setOpen] = React.useState(0);
  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <span className="label">Perguntas frequentes</span>
          <h2>O que voc&ecirc; precisa <em>saber</em>.</h2>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <div className="faq-item" key={i} data-open={open === i}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span className="plus">+</span>
              </button>
              <div className="faq-a"><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ────────── CONTATO ──────────
function Contato() {
  return (
    <section className="contact" id="contato">
      <div className="container contact-inner">
        <span className="label">Vamos adoçar seu dia?</span>
        <h2>Fala com a <em>Teresa</em>.</h2>
        <p className="lede">Encomendas, dúvidas e pedidos especiais — me chama por aqui. Respondo todos os dias, com carinho.</p>
        <div className="contact-cta-row">
          <a href={WA_LINK()} target="_blank" rel="noopener" className="btn btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.51 0 .19 5.32.18 11.87a11.83 11.83 0 0 0 1.6 5.94L0 24l6.34-1.66a11.86 11.86 0 0 0 5.72 1.46h.01c6.55 0 11.87-5.32 11.88-11.87a11.83 11.83 0 0 0-3.43-8.45ZM12.06 21.8h-.01a9.93 9.93 0 0 1-5.06-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.9 9.9 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.02 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.9 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07s-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01a1.1 1.1 0 0 0-.79.37c-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.06 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
            WhatsApp
          </a>
          <a href={IG_BIZ} target="_blank" rel="noopener" className="btn btn-ghost">@doucepatisseriecn</a>
          <a href={IG_PERSONAL} target="_blank" rel="noopener" className="btn btn-ghost">@teresapandrade</a>
        </div>
        <div className="contact-meta">
          <div className="contact-meta-item">
            <div className="label">WhatsApp</div>
            <div className="val">+55 64 9215-5118</div>
          </div>
          <div className="contact-meta-item">
            <div className="label">Atendimento</div>
            <div className="val">Caldas Novas — GO</div>
          </div>
          <div className="contact-meta-item">
            <div className="label">Horário</div>
            <div className="val">Seg a Sáb · 9h às 19h</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ────────── FOOTER ──────────
function Footer() {
  return (
    <footer className="footer">
      <span className="script">Douce</span>
      © {new Date().getFullYear()} Douce Pâtisserie · Feito com carinho em Caldas Novas · CNPJ em breve
    </footer>
  );
}

// ────────── FLOATING WA ──────────
function WaFab() {
  return (
    <a href={WA_LINK()} target="_blank" rel="noopener" className="wa-fab" aria-label="WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.52 3.48A11.93 11.93 0 0 0 12.06 0C5.51 0 .19 5.32.18 11.87a11.83 11.83 0 0 0 1.6 5.94L0 24l6.34-1.66a11.86 11.86 0 0 0 5.72 1.46h.01c6.55 0 11.87-5.32 11.88-11.87a11.83 11.83 0 0 0-3.43-8.45ZM12.06 21.8h-.01a9.93 9.93 0 0 1-5.06-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.9 9.9 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.02 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.9 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07s-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01a1.1 1.1 0 0 0-.79.37c-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.06 4.49.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
      </svg>
    </a>
  );
}

Object.assign(window, { Nav, Hero, Sobre, Cardapio, Galeria, Faq, Contato, Footer, WaFab });
