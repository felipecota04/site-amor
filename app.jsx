// app.jsx — Douce Pâtisserie main app + Tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "rose-dusty",
  "typography": "script-serif",
  "menuLayout": "grid",
  "heroStyle": "center",
  "density": "regular"
}/*EDITMODE-END*/;

// ─── palette presets ─────────────────────────────────────────
const PALETTES = {
  "rose-dusty": {
    "--c-bg": "#FBF6F1",
    "--c-surface": "#FFFFFF",
    "--c-rose-50": "#FBEDED",
    "--c-rose-200": "#EFD3D3",
    "--c-rose-400": "#D9A8A8",
    "--c-rose-600": "#B47A7A",
    "--c-rose-800": "#8E5757",
    "--c-nude": "#E8D9C9",
    "--c-taupe": "#8B7368",
    "--c-ink": "#3B2E2A",
    "--c-ink-soft": "#6B5B54",
    "--c-line": "rgba(139, 115, 104, 0.22)",
    "--c-gold": "#C9A876",
  },
  "rose-light": {
    "--c-bg": "#FFFBF8",
    "--c-surface": "#FFFFFF",
    "--c-rose-50": "#FCE9E9",
    "--c-rose-200": "#F5D3D3",
    "--c-rose-400": "#EAB4B4",
    "--c-rose-600": "#D49595",
    "--c-rose-800": "#A56F6F",
    "--c-nude": "#F3E5D6",
    "--c-taupe": "#A38B7E",
    "--c-ink": "#5E4A43",
    "--c-ink-soft": "#8A7468",
    "--c-line": "rgba(163, 139, 126, 0.2)",
    "--c-gold": "#D4B58A",
  },
  "rose-deep": {
    "--c-bg": "#F6EBE5",
    "--c-surface": "#FBF5F0",
    "--c-rose-50": "#F0D6D6",
    "--c-rose-200": "#DEB0B0",
    "--c-rose-400": "#C68888",
    "--c-rose-600": "#9C5A5A",
    "--c-rose-800": "#6B3A3A",
    "--c-nude": "#D8C2B0",
    "--c-taupe": "#735851",
    "--c-ink": "#2A1F1B",
    "--c-ink-soft": "#5A463F",
    "--c-line": "rgba(115, 88, 81, 0.28)",
    "--c-gold": "#B89065",
  },
  "nude-gold": {
    "--c-bg": "#F8F2EA",
    "--c-surface": "#FFFCF6",
    "--c-rose-50": "#F2E3D9",
    "--c-rose-200": "#E5CDB7",
    "--c-rose-400": "#D4B58A",
    "--c-rose-600": "#B89065",
    "--c-rose-800": "#8B6B47",
    "--c-nude": "#E8D9C9",
    "--c-taupe": "#8E7560",
    "--c-ink": "#3A2D24",
    "--c-ink-soft": "#6D5A4B",
    "--c-line": "rgba(142, 117, 96, 0.22)",
    "--c-gold": "#C9A876",
  },
};

// swatch arrays for the color picker (4 colors: rose-200, rose-600, nude, ink)
const PALETTE_SWATCHES = {
  "rose-dusty": ["#EFD3D3", "#B47A7A", "#E8D9C9", "#3B2E2A"],
  "rose-light": ["#F5D3D3", "#D49595", "#F3E5D6", "#5E4A43"],
  "rose-deep":  ["#DEB0B0", "#9C5A5A", "#D8C2B0", "#2A1F1B"],
  "nude-gold":  ["#E5CDB7", "#B89065", "#E8D9C9", "#3A2D24"],
};

// ─── type presets ────────────────────────────────────────────
const TYPOGRAPHY = {
  "script-serif": {
    "--f-script": `"Pinyon Script", cursive`,
    "--f-display": `"Cormorant Garamond", Georgia, serif`,
    "--f-body": `"Montserrat", system-ui, sans-serif`,
    "--f-label": `"Montserrat", system-ui, sans-serif`,
  },
  "serif-only": {
    "--f-script": `"Cormorant Garamond", Georgia, serif`,
    "--f-display": `"Cormorant Garamond", Georgia, serif`,
    "--f-body": `"Cormorant Garamond", Georgia, serif`,
    "--f-label": `"Montserrat", system-ui, sans-serif`,
  },
  "modern-sans": {
    "--f-script": `"Allura", "Pinyon Script", cursive`,
    "--f-display": `"Marcellus", "Cormorant Garamond", serif`,
    "--f-body": `"Inter", "Montserrat", system-ui, sans-serif`,
    "--f-label": `"Inter", "Montserrat", system-ui, sans-serif`,
  },
};

// ─── apply tokens as inline CSS variables on <html> ──────────
function useThemeVars(palette, typography) {
  React.useEffect(() => {
    const root = document.documentElement;
    const p = PALETTES[palette] || PALETTES["rose-dusty"];
    const t = TYPOGRAPHY[typography] || TYPOGRAPHY["script-serif"];
    Object.entries(p).forEach(([k, v]) => root.style.setProperty(k, v));
    Object.entries(t).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [palette, typography]);
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useThemeVars(t.palette, t.typography);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-density", t.density);
  }, [t.density]);

  return (
    <React.Fragment>
      <Nav />
      <main>
        <Hero style={t.heroStyle} />
        <Sobre />
        <Cardapio layout={t.menuLayout} />
        <Galeria />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WaFab />

      <TweaksPanel>
        <TweakSection label="Paleta" />
        <TweakColor
          label="Cores"
          value={PALETTE_SWATCHES[t.palette]}
          options={[
            PALETTE_SWATCHES["rose-dusty"],
            PALETTE_SWATCHES["rose-light"],
            PALETTE_SWATCHES["rose-deep"],
            PALETTE_SWATCHES["nude-gold"],
          ]}
          onChange={(arr) => {
            const found = Object.entries(PALETTE_SWATCHES).find(
              ([_, sw]) => sw.join() === arr.join()
            );
            if (found) setTweak("palette", found[0]);
          }}
        />

        <TweakSection label="Tipografia" />
        <TweakRadio
          label="Família"
          value={t.typography}
          options={[
            { value: "script-serif", label: "Script + Serifa" },
            { value: "serif-only",   label: "Só Serifa" },
            { value: "modern-sans",  label: "Sans Moderna" },
          ]}
          onChange={(v) => setTweak("typography", v)}
        />

        <TweakSection label="Hero" />
        <TweakRadio
          label="Estilo"
          value={t.heroStyle}
          options={[
            { value: "center",  label: "Logo Central" },
            { value: "split",   label: "Com Foto" },
            { value: "minimal", label: "Minimalista" },
          ]}
          onChange={(v) => setTweak("heroStyle", v)}
        />

        <TweakSection label="Cardápio" />
        <TweakRadio
          label="Layout"
          value={t.menuLayout}
          options={[
            { value: "grid",     label: "Grid" },
            { value: "list",     label: "Lista" },
            { value: "carousel", label: "Carrossel" },
          ]}
          onChange={(v) => setTweak("menuLayout", v)}
        />

        <TweakSection label="Espaçamento" />
        <TweakRadio
          label="Densidade"
          value={t.density}
          options={[
            { value: "compact", label: "Compacto" },
            { value: "regular", label: "Regular" },
            { value: "comfy",   label: "Espaçoso" },
          ]}
          onChange={(v) => setTweak("density", v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
