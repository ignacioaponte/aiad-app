import { useState, useRef } from "react";

const DARK = {
  bg: "#0e0e0f",
  surface: "#161618",
  card: "#1c1c1f",
  border: "#2a2a2e",
  borderHover: "#3a3a40",
  text: "#f0f0f2",
  muted: "#8a8a90",
  subtle: "#4a4a50",
  accent: "#a78bfa",
  accentDim: "#7c3aed22",
  accentBorder: "#7c3aed55",
  green: "#4ade80",
  greenDim: "#16a34a22",
  red: "#f87171",
  redDim: "#dc262622",
  amber: "#fbbf24",
  input: "#111113",
};

const Toggle = ({ value, onChange }) => (
  <button onClick={() => onChange(!value)} style={{ width: 40, height: 22, borderRadius: 11, background: value ? DARK.accent : DARK.subtle, border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }} aria-checked={value} role="switch">
    <span style={{ position: "absolute", top: 3, left: value ? 20 : 3, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left 0.2s" }} />
  </button>
);

const Label = ({ children }) => (
  <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", color: DARK.muted, textTransform: "uppercase" }}>{children}</span>
);

const Input = ({ label, placeholder, value, onChange, textarea, rows = 3, span = 2 }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, gridColumn: `span ${span}` }}>
    <Label>{label}</Label>
    {textarea ? (
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
        style={{ background: DARK.input, border: `1px solid ${DARK.border}`, borderRadius: 8, color: DARK.text, fontSize: 13, padding: "8px 12px", resize: "vertical", fontFamily: "inherit", outline: "none" }} />
    ) : (
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ background: DARK.input, border: `1px solid ${DARK.border}`, borderRadius: 8, color: DARK.text, fontSize: 13, padding: "8px 12px", fontFamily: "inherit", outline: "none", height: 36 }} />
    )}
  </div>
);

const DFYField = ({ label, dfy, onDfyChange, children }) => (
  <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Label>{label}</Label>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 11, color: dfy ? DARK.accent : DARK.muted }}>DFY</span>
        <Toggle value={dfy} onChange={onDfyChange} />
      </div>
    </div>
    {!dfy && children}
    {dfy && <div style={{ background: DARK.accentDim, border: `1px solid ${DARK.accentBorder}`, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: DARK.accent }}>✦ Seleccionado automáticamente por IA</div>}
  </div>
);

const Section = ({ title, step, children }) => (
  <div style={{ marginBottom: 28, width: "100%" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
      <span style={{ width: 22, height: 22, borderRadius: "50%", background: DARK.accentDim, border: `1px solid ${DARK.accentBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: DARK.accent, fontWeight: 600, flexShrink: 0 }}>{step}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: DARK.text }}>{title}</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, width: "100%" }}>
      {children}
    </div>
  </div>
);

const platforms = ["Meta", "TikTok", "YouTube", "Google", "Instagram", "LinkedIn", "X/Twitter", "Pinterest"];
const formats = ["UGC", "Mini-historia emocional", "Problema-solución", "Educativo corto", "Testimonio", "Comparativo", "Lista rápida"];
const tones = ["Inspiracional", "Urgente", "Conversacional", "Autoritativo", "Empático", "Humorístico", "Minimalista"];
const funnelStages = ["Tráfico frío", "Tráfico tibio", "Tráfico caliente"];
const angles = ["Dolor directo", "Deseo aspiracional", "Prueba social", "Mecanismo único", "Curiosidad", "Miedo/pérdida", "Autoridad"];
const enemies = ["El sistema", "La industria", "Las dietas tradicionales", "Los médicos convencionales", "El tiempo", "El entorno social", "La desinformación"];
const objections = ["Es muy caro", "No tengo tiempo", "Ya lo intenté antes", "No confío en resultados rápidos", "No es para mí", "Necesito pensarlo"];

const SelectField = ({ value, onChange, options }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    style={{ background: DARK.input, border: `1px solid ${DARK.border}`, borderRadius: 8, color: value ? DARK.text : DARK.muted, fontSize: 13, padding: "8px 12px", fontFamily: "inherit", outline: "none", height: 36, width: "100%" }}>
    <option value="">Seleccionar...</option>
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

const Chip = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{ padding: "5px 12px", borderRadius: 20, border: `1px solid ${active ? DARK.accentBorder : DARK.border}`, background: active ? DARK.accentDim : "transparent", color: active ? DARK.accent : DARK.muted, fontSize: 12, cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap" }}>
    {label}
  </button>
);

const DEPTHS = [
  { id: 1, name: "Flash", desc: "Velocidad máxima", detail: "10 hooks · 10 copies · 10 visuales · 10 CTAs" },
  { id: 2, name: "Realistic", desc: "Campaña real", detail: "Matriz · Anuncios completos · Scripts · Plan de testing" },
  { id: 3, name: "Advanced", desc: "Operaciones grandes", detail: "Todo + Hipótesis · Compliance · Variantes · Matriz de aprendizaje" },
];

const Divider = () => <div style={{ gridColumn: "span 2", height: 1, background: DARK.border, margin: "4px 0" }} />;

const parseOutput = (text) => {
  const sections = { full: text };
  const lower = text.toLowerCase();
  const ranges = [
    { key: "summary", starts: ["## resumen", "# resumen", "resumen estratégico", "**resumen"] },
    { key: "matrix",  starts: ["## matriz", "# matriz", "matriz de anuncios"] },
    { key: "cards",   starts: ["## ad-", "## ad 0", "## ad 1", "## anuncio", "ficha completa"] },
    { key: "visuals", starts: ["## banco", "# banco", "banco de visual", "assets visual", "## visual"] },
    { key: "testing", starts: ["## plan", "# plan", "plan de testing", "plan de test"] },
  ].map(s => {
    const idx = s.starts.reduce((best, kw) => {
      const i = lower.indexOf(kw);
      return (i !== -1 && (best === -1 || i < best)) ? i : best;
    }, -1);
    return { key: s.key, idx };
  }).filter(s => s.idx !== -1).sort((a, b) => a.idx - b.idx);

  ranges.forEach((s, i) => {
    const end = ranges[i + 1]?.idx ?? text.length;
    sections[s.key] = text.slice(s.idx, end).trim();
  });
  return sections;
};

const Markdown = ({ text }) => {
  if (!text) return null;
  const lines = text.split("\n");
  return (
    <div style={{ fontSize: 13, color: DARK.text, lineHeight: 1.7 }}>
      {lines.map((line, i) => {
        if (/^#{1,3}\s/.test(line)) {
          const lvl = (line.match(/^#+/) || [""])[0].length;
          const content = line.replace(/^#+\s*/, "");
          return <p key={i} style={{ fontWeight: 600, color: lvl === 1 ? DARK.text : lvl === 2 ? DARK.accent : DARK.muted, fontSize: lvl === 1 ? 15 : lvl === 2 ? 13 : 12, margin: "16px 0 4px" }}>{content}</p>;
        }
        if (/^\|/.test(line)) {
          const cells = line.split("|").filter(Boolean).map(c => c.trim());
          if (cells.every(c => /^[-:]+$/.test(c))) return null;
          return (
            <div key={i} style={{ display: "flex", gap: 1, marginBottom: 1 }}>
              {cells.map((c, j) => <span key={j} style={{ flex: 1, padding: "4px 8px", background: DARK.card, fontSize: 12, color: DARK.text, borderRadius: 2 }}>{c}</span>)}
            </div>
          );
        }
        if (/^[-*]\s/.test(line)) return <p key={i} style={{ margin: "2px 0", paddingLeft: 12 }}>· {line.replace(/^[-*]\s/, "")}</p>;
        if (/^\d+\.\s/.test(line)) return <p key={i} style={{ margin: "2px 0", paddingLeft: 12 }}>{line}</p>;
        if (line.trim() === "") return <div key={i} style={{ height: 6 }} />;
        const html = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
        return <p key={i} style={{ margin: "2px 0" }} dangerouslySetInnerHTML={{ __html: html }} />;
      })}
    </div>
  );
};

export default function AIAd() {
  const [apiKey, setApiKey] = useState("");
  const [offer, setOffer] = useState("");
  const [salesPlatform, setSalesPlatform] = useState("");
  const [brief, setBrief] = useState("");
  const [transformation, setTransformation] = useState("");
  const [avatarAge, setAvatarAge] = useState("");
  const [avatarGender, setAvatarGender] = useState("");
  const [avatarCountry, setAvatarCountry] = useState("");
  const [avatarDesires, setAvatarDesires] = useState("");
  const [avatarFears, setAvatarFears] = useState("");
  const [avatarProblems, setAvatarProblems] = useState("");
  const [avatarDream, setAvatarDream] = useState("");
  const [awareness, setAwareness] = useState(3);
  const [mechanism, setMechanism] = useState("");
  const [enemyDFY, setEnemyDFY] = useState(false);
  const [enemy, setEnemy] = useState("");
  const [promiseMain, setPromiseMain] = useState("");
  const [promiseForbidden, setPromiseForbidden] = useState("");
  const [aggressionAllowed, setAggressionAllowed] = useState(3);
  const [objectionDFY, setObjectionDFY] = useState(false);
  const [objection, setObjection] = useState("");
  const [angleDFY, setAngleDFY] = useState(false);
  const [angle, setAngle] = useState("");
  const [formatDFY, setFormatDFY] = useState(false);
  const [adFormat, setAdFormat] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [toneDFY, setToneDFY] = useState(false);
  const [tone, setTone] = useState("");
  const [aggressionDFY, setAggressionDFY] = useState(false);
  const [aggression, setAggression] = useState(3);
  const [funnel, setFunnel] = useState("");
  const [adCount, setAdCount] = useState(5);
  const [depth, setDepth] = useState(2);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");
  const [error, setError] = useState("");
  const outputRef = useRef(null);

  const togglePlatform = (p) => setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  const awarenessLabels = ["", "Sin conciencia", "Problema identificado", "Conoce soluciones", "Conoce productos", "Listo para comprar"];

  const buildPrompt = () => {
    const depthInstructions = {
      1: `OUTPUT NIVEL 1 (FLASH): Sé muy conciso. Entrega: 10 hooks, 10 copies cortos (max 2 líneas c/u), 10 prompts visuales, 10 CTAs. Sin explicaciones extra.`,
      2: `OUTPUT NIVEL 2 (REALISTIC): Genera LOS ${adCount} ANUNCIOS COMPLETOS usando EXACTAMENTE estos headers en este orden:\n\n## RESUMEN ESTRATÉGICO\n(oferta, avatar principal, dolor dominante, deseo dominante, nivel conciencia, plataforma, objetivo, ángulos, cantidad anuncios, hipótesis principal)\n\n## MATRIZ DE ANUNCIOS\n(tabla: ID | Ángulo | Avatar | Objeción | Formato | Visuales | Hook | CTA)\n\n## AD-01\n## AD-02\n... (una sección por anuncio con: Nombre, Objetivo, Ángulo, Formato, Plataforma, Objeción atacada, Nivel conciencia, Agresividad, Hipótesis, Razón de existir, Hook, Copy corto, Copy largo, Script video, Texto en pantalla, Prompt visual, CTA, Compliance, Variante recomendada)\n\n## BANCO DE VISUALES\n(tabla: Visual ID | Tipo | Descripción | Uso recomendado | Aspect Ratio)\n\n## PLAN DE TESTING\n(qué probar primero, variables a no mezclar, cuántos activar, presupuesto sugerido, métricas clave, cuándo pausar, cuándo duplicar, hipótesis a validar)`,
      3: `OUTPUT NIVEL 3 (ADVANCED): Usa EXACTAMENTE estos headers en este orden:\n\n## RESUMEN ESTRATÉGICO\n## MATRIZ DE ANUNCIOS\n## AD-01\n## AD-02\n... (una sección por anuncio)\n## BANCO DE VISUALES\n## PLAN DE TESTING\n## HIPÓTESIS DE CAMPAÑA\n## ANÁLISIS DE COMPLIANCE\n## VARIANTES A/B\n## MATRIZ DE APRENDIZAJE\n## PRÓXIMOS TESTS`
    };
    return `Eres un estratega de performance marketing y copywriter experto en paid ads. Genera ${adCount} anuncios de alta conversión.\n\nREGLAS:\n1. Ningún anuncio sin hipótesis\n2. Cada anuncio varía al menos: ángulo, dolor, objeción, visual, formato, promesa o tono\n3. Filtra compliance: sin garantías de ingresos, sin claims médicos exagerados, sin miedo excesivo\n4. Adapta a plataforma: ${selectedPlatforms.join(", ")}\n\nDATOS:\n- Oferta: ${offer}\n- Plataforma de ventas: ${salesPlatform}\n- Brief: ${brief}\n- Transformación: ${transformation}\n- Avatar: ${avatarAge} años, ${avatarGender}, ${avatarCountry}\n  Deseos: ${avatarDesires} | Miedos: ${avatarFears} | Problemas: ${avatarProblems} | Sueño: ${avatarDream}\n- Nivel de conciencia: ${awareness}/5 (${awarenessLabels[awareness]})\n- Mecanismo único: ${mechanism}\n- Enemigo: ${enemyDFY ? "ESCOGE TÚ EL MÁS EFECTIVO" : enemy}\n- Promesa permitida: ${promiseMain}\n- Promesas prohibidas: ${promiseForbidden}\n- Agresividad permitida en promesas: ${aggressionAllowed}/5\n- Objeción: ${objectionDFY ? "ASIGNA LA MÁS RELEVANTE POR ANUNCIO" : objection}\n- Ángulo: ${angleDFY ? "SELECCIONA LOS MÁS PODEROSOS" : angle}\n- Formato: ${formatDFY ? "ESCOGE EL ÓPTIMO POR ANUNCIO" : adFormat}\n- Tono: ${toneDFY ? "ADAPTA SEGÚN ÁNGULO" : tone}\n- Agresividad: ${aggressionDFY ? "CALIBRA SEGÚN ÁNGULO Y PLATAFORMA" : aggression + "/5"}\n- Etapa del embudo: ${funnel}\n- Plataformas: ${selectedPlatforms.join(", ")}\n\n${depthInstructions[depth]}`;
  };

  const generate = async () => {
    if (!offer.trim()) { setError("Ingresa al menos la oferta a promover."); return; }
    setError("");
    setLoading(true);
    setOutput(null);
try {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90000);
  const res = await fetch("/functions/generate", {
    method: "POST",
    signal: controller.signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: buildPrompt(),
      maxTokens: depth === 1 ? 2000 : depth === 2 ? 8000 : 12000,
    }),
  });
      clearTimeout(timeout);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(`HTTP ${res.status}: ${errData?.error?.message || res.statusText}`);
      }
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.map(b => b.text || "").join("\n") || "";
      if (!text.trim()) throw new Error("La IA devolvió una respuesta vacía.");
      setOutput(text);
      setActiveTab("summary");
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e) {
      if (e.name === "AbortError") setError("Tiempo de espera agotado (90s). Reduce la cantidad de anuncios o usa nivel Flash.");
      else setError(`Error: ${e.message}`);
    }
    setLoading(false);
  };

  const outputSections = output ? parseOutput(output) : null;
  const tabs = [
    { id: "summary", label: "Resumen" },
    { id: "matrix",  label: "Matriz" },
    { id: "cards",   label: "Fichas" },
    { id: "visuals", label: "Visuales" },
    { id: "testing", label: "Testing" },
    { id: "full",    label: "Completo" },
  ];

  return (
    <div style={{ background: DARK.bg, minHeight: "100vh", fontFamily: "'Montserrat', sans-serif", color: DARK.text, padding: "0 0 60px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <div style={{ padding: "32px 0 24px", borderBottom: `1px solid ${DARK.border}`, marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: DARK.accentDim, border: `1px solid ${DARK.accentBorder}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 16 }}>✦</span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>AIAd</span>
            <span style={{ fontSize: 12, color: DARK.muted, marginLeft: 4, letterSpacing: "0.05em" }}>Ad Generator</span>
          </div>
        </div>

        {/* STEP 1 */}
        <Section title="Oferta & Producto" step="1">
          <Input label="Nombre de la oferta" placeholder="Ej: Curso de trading avanzado" value={offer} onChange={setOffer} span={1} />
          <Input label="Plataforma de ventas" placeholder="Ej: hotmart.com/mi-curso" value={salesPlatform} onChange={setSalesPlatform} span={1} />
          <Input label="Brief de la oferta" placeholder="Describe la oferta: qué es, qué incluye, precio, garantía..." value={brief} onChange={setBrief} textarea rows={3} span={2} />
          <Input label="Transformación que ofrece" placeholder="Antes: X persona con problema Y → Después: resultado Z" value={transformation} onChange={setTransformation} textarea rows={2} span={2} />
          <Input label="Mecanismo único" placeholder="El 'por qué esto funciona': explicación lógica que conecta problema con solución" value={mechanism} onChange={setMechanism} textarea rows={2} span={2} />
        </Section>

        {/* STEP 2 */}
        <Section title="Avatar del comprador" step="2">
          <Input label="Edad" placeholder="Ej: 28-45" value={avatarAge} onChange={setAvatarAge} span={1} />
          <Input label="Género" placeholder="Ej: Hombres" value={avatarGender} onChange={setAvatarGender} span={1} />
          <Input label="País / Región" placeholder="Ej: Colombia, México, España" value={avatarCountry} onChange={setAvatarCountry} span={2} />
          <Input label="Deseos y cosas que quiere" placeholder="Lo que desea conseguir, tener o ser" value={avatarDesires} onChange={setAvatarDesires} textarea rows={2} span={2} />
          <Input label="Frustraciones y miedos" placeholder="Qué le frustra, qué teme que pase" value={avatarFears} onChange={setAvatarFears} textarea rows={2} span={2} />
          <Input label="Problemas actuales" placeholder="Con qué lucha día a día" value={avatarProblems} onChange={setAvatarProblems} textarea rows={2} span={2} />
          <Input label="Gran deseo final" placeholder="El sueño máximo que quiere lograr" value={avatarDream} onChange={setAvatarDream} textarea rows={2} span={2} />
        </Section>

        {/* STEP 3 */}
        <Section title="Estrategia" step="3">
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
            <Label>Nivel de conciencia del mercado</Label>
            <div style={{ display: "flex", gap: 8 }}>
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setAwareness(n)} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: `1px solid ${awareness === n ? DARK.accentBorder : DARK.border}`, background: awareness === n ? DARK.accentDim : "transparent", color: awareness === n ? DARK.accent : DARK.muted, cursor: "pointer", fontSize: 13, fontWeight: awareness === n ? 600 : 400 }}>
                  {n}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 12, color: DARK.accent }}>{awareness} — {awarenessLabels[awareness]}</span>
          </div>

          <Divider />

          <DFYField label="Enemigo del anuncio" dfy={enemyDFY} onDfyChange={setEnemyDFY}>
            <SelectField value={enemy} onChange={setEnemy} options={enemies} />
          </DFYField>

          <Input label="Promesa principal permitida" placeholder="Qué sí se puede prometer" value={promiseMain} onChange={setPromiseMain} span={1} />
          <Input label="Promesas prohibidas" placeholder="Qué NO se puede decir" value={promiseForbidden} onChange={setPromiseForbidden} span={1} />

          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 6 }}>
            <Label>Nivel de agresividad permitido en promesas: {aggressionAllowed}/5</Label>
            <input type="range" min={1} max={5} step={1} value={aggressionAllowed} onChange={e => setAggressionAllowed(Number(e.target.value))} style={{ width: "100%", accentColor: DARK.accent }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {["Suave","Medio","Directo","Agresivo","Riesgoso"].map((l,i) => (
                <span key={i} style={{ fontSize: 11, color: aggressionAllowed === i+1 ? DARK.accent : DARK.subtle }}>{l}</span>
              ))}
            </div>
          </div>

          <Divider />

          <DFYField label="Objeción principal" dfy={objectionDFY} onDfyChange={setObjectionDFY}>
            <SelectField value={objection} onChange={setObjection} options={objections} />
          </DFYField>
          <DFYField label="Ángulo de venta" dfy={angleDFY} onDfyChange={setAngleDFY}>
            <SelectField value={angle} onChange={setAngle} options={angles} />
          </DFYField>
          <DFYField label="Formato del anuncio" dfy={formatDFY} onDfyChange={setFormatDFY}>
            <SelectField value={adFormat} onChange={setAdFormat} options={formats} />
          </DFYField>
          <DFYField label="Tono de comunicación" dfy={toneDFY} onDfyChange={setToneDFY}>
            <SelectField value={tone} onChange={setTone} options={tones} />
          </DFYField>

          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Label>Nivel de agresividad del anuncio: {aggressionDFY ? "DFY" : `${aggression}/5`}</Label>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, color: aggressionDFY ? DARK.accent : DARK.muted }}>DFY</span>
                <Toggle value={aggressionDFY} onChange={setAggressionDFY} />
              </div>
            </div>
            {!aggressionDFY && (
              <>
                <input type="range" min={1} max={5} step={1} value={aggression} onChange={e => setAggression(Number(e.target.value))} style={{ width: "100%", accentColor: DARK.accent }} />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  {["Suave","Medio","Directo","Agresivo","Riesgoso"].map((l,i) => (
                    <span key={i} style={{ fontSize: 11, color: aggression === i+1 ? DARK.accent : DARK.subtle }}>{l}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </Section>

        {/* STEP 4 */}
        <Section title="Plataforma & Embudo" step="4">
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
            <Label>Plataformas</Label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {platforms.map(p => <Chip key={p} label={p} active={selectedPlatforms.includes(p)} onClick={() => togglePlatform(p)} />)}
            </div>
          </div>
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
            <Label>Etapa del embudo</Label>
            <div style={{ display: "flex", gap: 8 }}>
              {funnelStages.map(s => (
                <button key={s} onClick={() => setFunnel(s)} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: `1px solid ${funnel === s ? DARK.accentBorder : DARK.border}`, background: funnel === s ? DARK.accentDim : "transparent", color: funnel === s ? DARK.accent : DARK.muted, cursor: "pointer", fontSize: 12 }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* STEP 5 */}
        <Section title="Output" step="5">
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
            <Label>Cantidad de anuncios: {adCount}</Label>
            <input type="range" min={1} max={20} step={1} value={adCount} onChange={e => setAdCount(Number(e.target.value))} style={{ width: "100%", accentColor: DARK.accent }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {[1,5,10,15,20].map(n => <span key={n} style={{ fontSize: 11, color: adCount === n ? DARK.accent : DARK.subtle }}>{n}</span>)}
            </div>
          </div>
          <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
            <Label>Profundidad del output</Label>
            {DEPTHS.map(d => (
              <button key={d.id} onClick={() => setDepth(d.id)} style={{ padding: "12px 16px", borderRadius: 10, border: `1px solid ${depth === d.id ? DARK.accentBorder : DARK.border}`, background: depth === d.id ? DARK.accentDim : "transparent", cursor: "pointer", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: depth === d.id ? DARK.accent : DARK.text }}>{d.id} · {d.name}</div>
                  <div style={{ fontSize: 11, color: DARK.muted, marginTop: 2 }}>{d.detail}</div>
                </div>
                <span style={{ fontSize: 11, color: DARK.muted }}>{d.desc}</span>
              </button>
            ))}
          </div>
        </Section>

        {depth >= 2 && adCount > 5 && (
          <div style={{ background: DARK.accentDim, border: `1px solid ${DARK.accentBorder}`, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: DARK.accent, marginBottom: 16 }}>
            ⚠ Más de 5 anuncios en nivel {depth === 2 ? "Realistic" : "Advanced"} puede generar output incompleto. Recomendado: máx 5.
          </div>
        )}

        {error && (
          <div style={{ background: DARK.redDim, border: `1px solid ${DARK.red}33`, borderRadius: 8, padding: "10px 14px", fontSize: 13, color: DARK.red, marginBottom: 16 }}>
            {error}
          </div>
        )}

        <button onClick={generate} disabled={loading} style={{ width: "100%", padding: "14px 0", borderRadius: 10, background: loading ? DARK.accentDim : DARK.accent, border: `1px solid ${loading ? DARK.accentBorder : "transparent"}`, color: loading ? DARK.accent : "#fff", fontSize: 14, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", letterSpacing: "0.02em", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          {loading && <span style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${DARK.accentBorder}`, borderTopColor: DARK.accent, display: "inline-block", animation: "spin 0.8s linear infinite" }} />}
          {loading ? `Generando ${adCount} anuncio${adCount !== 1 ? "s" : ""}...` : `✦ Generar ${adCount} anuncio${adCount !== 1 ? "s" : ""}`}
        </button>

        {loading && (
          <div style={{ marginTop: 16, padding: "14px 18px", background: DARK.card, border: `1px solid ${DARK.border}`, borderRadius: 10 }}>
            {["Analizando oferta y avatar","Detectando ángulos","Construyendo matriz","Redactando anuncios"].map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < 3 ? 6 : 0 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: DARK.accent, animation: `pulse 1.2s ease-in-out ${i * 0.3}s infinite`, display: "inline-block" }} />
                <span style={{ fontSize: 12, color: DARK.muted }}>{step}</span>
              </div>
            ))}
          </div>
        )}

        {/* OUTPUT */}
        {output && (
          <div ref={outputRef} style={{ marginTop: 48 }}>
            <div style={{ borderBottom: `1px solid ${DARK.border}`, marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 4, overflowX: "auto" }}>
                {tabs.map(t => (
                  <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: "8px 16px", background: "transparent", border: "none", borderBottom: `2px solid ${activeTab === t.id ? DARK.accent : "transparent"}`, color: activeTab === t.id ? DARK.accent : DARK.muted, cursor: "pointer", fontSize: 13, whiteSpace: "nowrap", transition: "all 0.15s", fontFamily: "inherit" }}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ background: DARK.card, borderRadius: 12, border: `1px solid ${DARK.border}`, padding: "20px 24px" }}>
              {outputSections?.[activeTab] ? <Markdown text={outputSections[activeTab]} /> : <div style={{ fontSize: 13, color: DARK.muted, textAlign: "center", padding: "24px 0" }}>Esta sección no está disponible en el nivel de output seleccionado</div>}
            </div>
            <button onClick={() => { const b = new Blob([output], { type: "text/plain" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `aiad-${offer.slice(0,20).replace(/\s/g,"-")}.txt`; a.click(); }} style={{ marginTop: 12, padding: "8px 16px", background: "transparent", border: `1px solid ${DARK.border}`, borderRadius: 8, color: DARK.muted, fontSize: 12, cursor: "pointer", display: "block", marginLeft: "auto", fontFamily: "inherit" }}>
              ↓ Exportar output
            </button>
          </div>
        )}
      </div>
    </div>
  );
}