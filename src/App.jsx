import { useState, useEffect, useRef, useCallback } from "react";

const COMPOUNDS = [
  {
    id: "4-aco-dmt",
    name: "4-AcO-DMT",
    fullName: "4-Acetoxy-N,N-dimethyltryptamine",
    cas: "92292-84-7",
    formula: "C₁₄H₁₈N₂O₂",
    molarMass: "246.31 g/mol",
    class: "Tryptamine",
    subclass: "Psilocin Prodrug",
    status: "Unscheduled (most jurisdictions)",
    roa: ["Oral", "Insufflation", "IM"],
    duration: { onset: "20-40 min", peak: "2-3 hr", total: "4-6 hr" },
    dosage: { threshold: "5 mg", light: "10-15 mg", common: "15-25 mg", strong: "25-40 mg" },
    receptors: [
      { name: "5-HT₂ₐ", affinity: "High", type: "Agonist" },
      { name: "5-HT₂c", affinity: "Moderate", type: "Agonist" },
      { name: "5-HT₁ₐ", affinity: "Moderate", type: "Partial Agonist" },
    ],
    description: "A synthetic tryptamine and prodrug of psilocin (4-HO-DMT). First synthesized by David Nichols in the 1990s as a potentially useful alternative to psilocybin for pharmacological studies. Subjective effects are widely reported as nearly indistinguishable from psilocybin mushrooms.",
    safety: "Low toxicity profile based on structural similarity to psilocin. No known deaths attributed solely to this compound. Contraindicated with lithium and tramadol.",
    legalNotes: "Unscheduled in most countries. May fall under analogue acts in the US, UK, and Australia. Explicitly scheduled in Sweden, Denmark, and Italy.",
    references: 47,
    experiences: 1243,
    lastUpdated: "2026-01-28",
    tags: ["Psychedelic", "Tryptamine", "Prodrug", "Serotonergic"],
  },
  {
    id: "2-fdck",
    name: "2-FDCK",
    fullName: "2-Fluorodeschloroketamine",
    cas: "111982-50-4",
    formula: "C₁₃H₁₆FNO",
    molarMass: "221.27 g/mol",
    class: "Arylcyclohexylamine",
    subclass: "Dissociative",
    status: "Controlled (varies)",
    roa: ["Oral", "Insufflation", "IM"],
    duration: { onset: "10-20 min", peak: "1-2 hr", total: "3-5 hr" },
    dosage: { threshold: "15 mg", light: "25-50 mg", common: "50-100 mg", strong: "100-175 mg" },
    receptors: [
      { name: "NMDA", affinity: "High", type: "Antagonist" },
      { name: "σ₁", affinity: "Moderate", type: "Agonist" },
      { name: "D₂", affinity: "Low", type: "Agonist" },
    ],
    description: "A fluorinated analogue of ketamine with similar dissociative effects. The fluorine substitution at the 2-position replaces the chlorine found in ketamine, resulting in reportedly similar but slightly longer-lasting effects with a gentler onset curve.",
    safety: "Limited formal toxicology data. Bladder toxicity risk assumed based on ketamine analogy. Avoid frequent/heavy use. Do not combine with depressants.",
    legalNotes: "Scheduled in Belgium, Brazil, Canada, Italy, Latvia, and the UK. Unscheduled in many other jurisdictions but may fall under analogue provisions.",
    references: 28,
    experiences: 876,
    lastUpdated: "2026-02-03",
    tags: ["Dissociative", "Arylcyclohexylamine", "NMDA Antagonist"],
  },
  {
    id: "1p-lsd",
    name: "1P-LSD",
    fullName: "1-Propionyl-d-lysergic acid diethylamide",
    cas: "2349358-81-0",
    formula: "C₂₃H₂₉N₃O₂",
    molarMass: "379.50 g/mol",
    class: "Lysergamide",
    subclass: "LSD Prodrug",
    status: "Varies by jurisdiction",
    roa: ["Oral (sublingual)"],
    duration: { onset: "45-90 min", peak: "3-5 hr", total: "8-12 hr" },
    dosage: { threshold: "15 µg", light: "25-50 µg", common: "75-150 µg", strong: "150-300 µg" },
    receptors: [
      { name: "5-HT₂ₐ", affinity: "High", type: "Partial Agonist" },
      { name: "5-HT₂c", affinity: "Moderate", type: "Agonist" },
      { name: "D₂", affinity: "Low", type: "Partial Agonist" },
    ],
    description: "A semi-synthetic lysergamide and prodrug of LSD-25. Discovered by David Nichols' team and first made commercially available in 2015. Hydrolysis of the propionyl group yields LSD, making effects virtually identical to LSD-25 at equipotent doses.",
    safety: "Assumed safety profile equivalent to LSD-25. Extremely high therapeutic index. No known lethal dose in humans. Contraindicated with lithium. Avoid in personal or family history of psychotic disorders.",
    legalNotes: "Scheduled in Germany (NpSG), Switzerland, Sweden, Denmark, Japan, Latvia, and Romania. Controlled as LSD analogue in several other jurisdictions.",
    references: 62,
    experiences: 2156,
    lastUpdated: "2026-02-09",
    tags: ["Psychedelic", "Lysergamide", "Prodrug", "Serotonergic"],
  },
  {
    id: "bpc-157",
    name: "BPC-157",
    fullName: "Body Protection Compound-157",
    cas: "137525-51-0",
    formula: "C₆₂H₉₈N₁₆O₂₂",
    molarMass: "1419.53 g/mol",
    class: "Peptide",
    subclass: "Gastric Pentadecapeptide",
    status: "Unregulated (most)",
    roa: ["Subcutaneous", "Oral", "IM"],
    duration: { onset: "Days", peak: "1-2 weeks", total: "4-6 weeks (course)" },
    dosage: { threshold: "100 µg", light: "200 µg", common: "250-500 µg", strong: "500-750 µg" },
    receptors: [
      { name: "NO system", affinity: "Moderate", type: "Modulator" },
      { name: "VEGF", affinity: "Moderate", type: "Upregulator" },
      { name: "GH receptor", affinity: "Low", type: "Modulator" },
    ],
    description: "A synthetic peptide derived from a partial sequence of body protection compound found in human gastric juice. Extensively studied in animal models for wound healing, tendon/ligament repair, gut healing, and neuroprotection. Human clinical trial data remains limited.",
    safety: "No reported serious adverse effects in available literature. Most safety data from animal studies. Long-term human safety profile not established. Potential concern for angiogenesis in individuals with active malignancies.",
    legalNotes: "Not approved as a pharmaceutical in any jurisdiction. Sold as a 'research chemical' in most countries. Banned by WADA for athletic competition. FDA has issued warning letters to vendors making therapeutic claims.",
    references: 118,
    experiences: 3420,
    lastUpdated: "2026-02-10",
    tags: ["Peptide", "Healing", "Gastroprotective", "Nootropic-adjacent"],
  },
  {
    id: "diclazepam",
    name: "Diclazepam",
    fullName: "7-Chloro-5-(2-chlorophenyl)-1-methyl-1,3-dihydro-2H-1,4-benzodiazepin-2-one",
    cas: "2894-68-0",
    formula: "C₁₆H₁₂Cl₂N₂O",
    molarMass: "319.19 g/mol",
    class: "Benzodiazepine",
    subclass: "Chlorinated 1,4-Benzodiazepine",
    status: "Controlled (many)",
    roa: ["Oral", "Sublingual"],
    duration: { onset: "30-60 min", peak: "2-4 hr", total: "10-20 hr" },
    dosage: { threshold: "0.25 mg", light: "0.5-1 mg", common: "1-2 mg", strong: "2-4 mg" },
    receptors: [
      { name: "GABA-A", affinity: "High", type: "Positive Allosteric Modulator" },
    ],
    description: "A benzodiazepine analogue first synthesized in 1960 by Leo Sternbach's team at Hoffmann-La Roche but never marketed as a pharmaceutical. Structurally, it is the 2'-chloro analogue of diazepam. Often used in self-directed benzodiazepine tapers due to its long half-life and predictable pharmacokinetics.",
    safety: "High risk of dependence and severe withdrawal syndrome. Respiratory depression risk when combined with opioids or alcohol. Blackout risk at higher doses. Tolerance develops rapidly.",
    legalNotes: "Scheduled in the UK, Germany, Sweden, and several other European countries. Federal analogue act may apply in the US. Increasingly restricted globally.",
    references: 34,
    experiences: 654,
    lastUpdated: "2026-01-15",
    tags: ["Depressant", "Benzodiazepine", "GABAergic", "Long-acting"],
  },
];

const COMPOUND_CLASSES = [
  { name: "Tryptamines", count: 47, color: "#7B68EE" },
  { name: "Lysergamides", count: 18, color: "#DA70D6" },
  { name: "Phenethylamines", count: 63, color: "#FF6B6B" },
  { name: "Arylcyclohexylamines", count: 22, color: "#4ECDC4" },
  { name: "Benzodiazepines", count: 38, color: "#FFD93D" },
  { name: "Cathinones", count: 41, color: "#FF8C42" },
  { name: "Peptides", count: 56, color: "#6BCB77" },
  { name: "Cannabinoids", count: 34, color: "#95D5B2" },
  { name: "Opioids", count: 29, color: "#E76F51" },
  { name: "Amphetamines", count: 31, color: "#F4A261" },
  { name: "Nootropics", count: 44, color: "#48BFE3" },
  { name: "Other", count: 52, color: "#8D99AE" },
];

const STATS = { compounds: 475, experiences: 28400, references: 12600, jurisdictions: 89 };

const HexGrid = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width = canvas.offsetWidth * 2;
    const h = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);
    const dw = canvas.offsetWidth, dh = canvas.offsetHeight;

    const drawHex = (x, y, r, alpha) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(100, 220, 200, ${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    };

    const r = 30;
    const xStep = r * 1.75;
    const yStep = r * 1.52;
    for (let row = -1; row < dh / yStep + 1; row++) {
      for (let col = -1; col < dw / xStep + 1; col++) {
        const x = col * xStep + (row % 2 ? xStep / 2 : 0);
        const y = row * yStep;
        const dist = Math.sqrt((x - dw / 2) ** 2 + (y - dh / 2) ** 2);
        const maxDist = Math.sqrt((dw / 2) ** 2 + (dh / 2) ** 2);
        const alpha = Math.max(0.02, 0.12 - (dist / maxDist) * 0.12);
        drawHex(x, y, r, alpha);
      }
    }
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
};

const MoleculeViz = ({ compound }) => {
  const atoms = [
    { x: 50, y: 30, label: "N", color: "#48BFE3" },
    { x: 35, y: 50, label: "C", color: "#8D99AE" },
    { x: 65, y: 50, label: "C", color: "#8D99AE" },
    { x: 20, y: 35, label: "C", color: "#8D99AE" },
    { x: 80, y: 35, label: "O", color: "#FF6B6B" },
    { x: 50, y: 70, label: "C", color: "#8D99AE" },
    { x: 30, y: 75, label: "N", color: "#48BFE3" },
    { x: 70, y: 75, label: "C", color: "#8D99AE" },
  ];
  const bonds = [[0,1],[0,2],[1,3],[2,4],[1,5],[5,6],[5,7],[2,7]];

  return (
    <svg viewBox="0 0 100 100" style={{ width: 120, height: 120, opacity: 0.6 }}>
      {bonds.map(([a, b], i) => (
        <line key={i} x1={atoms[a].x} y1={atoms[a].y} x2={atoms[b].x} y2={atoms[b].y}
          stroke="rgba(100,220,200,0.3)" strokeWidth="1" />
      ))}
      {atoms.map((a, i) => (
        <g key={i}>
          <circle cx={a.x} cy={a.y} r="4" fill={a.color} opacity="0.5" />
          <text x={a.x} y={a.y + 1.5} textAnchor="middle" fill={a.color} fontSize="5"
            fontFamily="'IBM Plex Mono', monospace" fontWeight="600">{a.label}</text>
        </g>
      ))}
    </svg>
  );
};

const StatusBadge = ({ status }) => {
  const isControlled = status.toLowerCase().includes("controlled") || status.toLowerCase().includes("varies");
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: 4,
      fontSize: 11,
      fontWeight: 600,
      fontFamily: "'IBM Plex Mono', monospace",
      letterSpacing: "0.03em",
      background: isControlled ? "rgba(231,111,81,0.15)" : "rgba(107,203,119,0.15)",
      color: isControlled ? "#E76F51" : "#6BCB77",
      border: `1px solid ${isControlled ? "rgba(231,111,81,0.3)" : "rgba(107,203,119,0.3)"}`,
    }}>
      {status}
    </span>
  );
};

const CompoundCard = ({ compound, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const classColor = COMPOUND_CLASSES.find(c => compound.tags.some(t => c.name.toLowerCase().includes(t.toLowerCase())))?.color || "#48BFE3";

  return (
    <div
      onClick={() => onClick(compound)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 8,
        padding: "20px 24px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.3)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: classColor, opacity: 0.6 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#E8E6E3", fontFamily: "'IBM Plex Sans', sans-serif" }}>
              {compound.name}
            </h3>
            <StatusBadge status={compound.status} />
          </div>
          <p style={{ margin: "0 0 8px 0", fontSize: 12, color: "#6B7280", fontFamily: "'IBM Plex Mono', monospace" }}>
            {compound.fullName}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>
              <span style={{ color: "#48BFE3" }}>CAS</span> {compound.cas}
            </span>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>
              <span style={{ color: "#48BFE3" }}>MW</span> {compound.molarMass}
            </span>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>
              <span style={{ color: "#48BFE3" }}>Class</span> {compound.class}
            </span>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {compound.tags.map(tag => (
              <span key={tag} style={{
                padding: "2px 8px", borderRadius: 3, fontSize: 10, fontWeight: 500,
                background: "rgba(72,191,227,0.08)", color: "#48BFE3",
                fontFamily: "'IBM Plex Mono', monospace",
              }}>{tag}</span>
            ))}
          </div>
        </div>
        <MoleculeViz compound={compound} />
      </div>
      <div style={{
        display: "flex", gap: 20, marginTop: 16, paddingTop: 12,
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        <span style={{ fontSize: 11, color: "#6B7280" }}>
          <span style={{ color: "#E8E6E3", fontWeight: 600 }}>{compound.references}</span> references
        </span>
        <span style={{ fontSize: 11, color: "#6B7280" }}>
          <span style={{ color: "#E8E6E3", fontWeight: 600 }}>{compound.experiences.toLocaleString()}</span> experiences
        </span>
        <span style={{ fontSize: 11, color: "#6B7280" }}>
          Updated {compound.lastUpdated}
        </span>
      </div>
    </div>
  );
};

const CompoundDetail = ({ compound, onBack }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview", "pharmacology", "dosage", "safety", "legal", "experiences"];

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: "#48BFE3", cursor: "pointer",
        fontSize: 13, fontFamily: "'IBM Plex Mono', monospace", padding: 0, marginBottom: 24,
        display: "flex", alignItems: "center", gap: 6,
      }}>
        ← Back to compounds
      </button>

      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 800, color: "#E8E6E3", fontFamily: "'IBM Plex Sans', sans-serif" }}>
            {compound.name}
          </h1>
          <StatusBadge status={compound.status} />
        </div>
        <p style={{ margin: 0, fontSize: 15, color: "#6B7280", fontFamily: "'IBM Plex Mono', monospace" }}>
          {compound.fullName}
        </p>
        <div style={{ display: "flex", gap: 20, marginTop: 12, flexWrap: "wrap" }}>
          {[
            ["Formula", compound.formula],
            ["CAS", compound.cas],
            ["Molecular Weight", compound.molarMass],
            ["Class", `${compound.class} › ${compound.subclass}`],
          ].map(([label, value]) => (
            <div key={label} style={{ fontSize: 13 }}>
              <span style={{ color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}>{label}</span>
              <br />
              <span style={{ color: "#C9C5BF" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: "flex", gap: 2, marginBottom: 32, borderBottom: "1px solid rgba(255,255,255,0.06)",
        overflowX: "auto",
      }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            background: activeTab === tab ? "rgba(72,191,227,0.1)" : "transparent",
            border: "none", borderBottom: activeTab === tab ? "2px solid #48BFE3" : "2px solid transparent",
            color: activeTab === tab ? "#48BFE3" : "#6B7280",
            padding: "10px 18px", cursor: "pointer", fontSize: 13, fontWeight: 500,
            fontFamily: "'IBM Plex Sans', sans-serif", textTransform: "capitalize",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}>{tab}</button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(255,255,255,0.06)", gridColumn: "1 / -1",
          }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
              Description
            </h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "#B0ACA6" }}>
              {compound.description}
            </p>
          </div>
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
              Duration Profile
            </h3>
            {Object.entries(compound.duration).map(([key, val]) => (
              <div key={key} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <span style={{ fontSize: 13, color: "#6B7280", textTransform: "capitalize" }}>{key}</span>
                <span style={{ fontSize: 13, color: "#E8E6E3", fontFamily: "'IBM Plex Mono', monospace" }}>{val}</span>
              </div>
            ))}
          </div>
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
              Routes of Administration
            </h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {compound.roa.map(r => (
                <span key={r} style={{
                  padding: "6px 14px", borderRadius: 6, fontSize: 13, fontWeight: 500,
                  background: "rgba(72,191,227,0.08)", color: "#48BFE3",
                  border: "1px solid rgba(72,191,227,0.15)",
                }}>{r}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "pharmacology" && (
        <div style={{
          background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace" }}>
            Receptor Binding Profile
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "rgba(255,255,255,0.04)", borderRadius: 6, overflow: "hidden" }}>
            {["Receptor", "Affinity", "Action"].map(h => (
              <div key={h} style={{ padding: "10px 16px", background: "#111", fontSize: 11, fontWeight: 600, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {h}
              </div>
            ))}
            {compound.receptors.map((r, i) => (
              ["name", "affinity", "type"].map((field, j) => (
                <div key={`${i}-${j}`} style={{
                  padding: "12px 16px", background: i % 2 ? "rgba(255,255,255,0.01)" : "#0D0D0D",
                  fontSize: 13, color: field === "name" ? "#E8E6E3" : "#9CA3AF",
                  fontFamily: field === "name" ? "'IBM Plex Mono', monospace" : "'IBM Plex Sans', sans-serif",
                  fontWeight: field === "name" ? 600 : 400,
                }}>
                  {r[field]}
                </div>
              ))
            ))}
          </div>
        </div>
      )}

      {activeTab === "dosage" && (
        <div style={{
          background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace" }}>
            Dosage Guidelines
          </h3>
          <div style={{
            padding: "12px 16px", borderRadius: 6, marginBottom: 20,
            background: "rgba(231,111,81,0.08)", border: "1px solid rgba(231,111,81,0.2)",
          }}>
            <p style={{ margin: 0, fontSize: 12, color: "#E76F51", lineHeight: 1.6 }}>
              ⚠ These are approximate ranges compiled from community reports and limited clinical data. Individual sensitivity varies dramatically. Always start with a threshold dose when trying a new substance or batch.
            </p>
          </div>
          {Object.entries(compound.dosage).map(([level, dose], i) => {
            const colors = { threshold: "#6BCB77", light: "#48BFE3", common: "#FFD93D", strong: "#E76F51" };
            const widths = { threshold: 15, light: 35, common: 65, strong: 90 };
            return (
              <div key={level} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: colors[level], fontWeight: 600, textTransform: "capitalize" }}>{level}</span>
                  <span style={{ fontSize: 13, color: "#E8E6E3", fontFamily: "'IBM Plex Mono', monospace" }}>{dose}</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.04)", borderRadius: 2 }}>
                  <div style={{ height: "100%", width: `${widths[level]}%`, background: colors[level], borderRadius: 2, opacity: 0.6 }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "safety" && (
        <div>
          <div style={{
            background: "rgba(231,111,81,0.05)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(231,111,81,0.15)", marginBottom: 20,
          }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#E76F51", fontFamily: "'IBM Plex Mono', monospace" }}>
              ⚠ Safety Information
            </h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "#B0ACA6" }}>
              {compound.safety}
            </p>
          </div>
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace" }}>
              Harm Reduction Checklist
            </h3>
            {[
              "Always volumetrically dose — never eyeball powders",
              "Use reagent testing kits to verify identity",
              "Start with a threshold dose from every new batch",
              "Never combine with MAOIs, lithium, or tramadol without research",
              "Have a sober sitter present for first experiences",
              "Research drug interactions thoroughly before combining",
              "Stay hydrated but avoid overhydration",
              "Set and setting matter — prepare your environment",
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0",
                borderBottom: i < 7 ? "1px solid rgba(255,255,255,0.03)" : "none",
              }}>
                <span style={{ color: "#6BCB77", fontSize: 14, marginTop: 1 }}>✓</span>
                <span style={{ fontSize: 13, color: "#B0ACA6", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "legal" && (
        <div style={{
          background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace" }}>
            Legal Status Overview
          </h3>
          <p style={{ margin: "0 0 20px", fontSize: 14, lineHeight: 1.7, color: "#B0ACA6" }}>
            {compound.legalNotes}
          </p>
          <div style={{
            padding: "12px 16px", borderRadius: 6,
            background: "rgba(72,191,227,0.05)", border: "1px solid rgba(72,191,227,0.15)",
          }}>
            <p style={{ margin: 0, fontSize: 12, color: "#48BFE3", lineHeight: 1.6 }}>
              ℹ Legal status information is updated regularly but may not reflect the most recent legislative changes. Always verify current local laws before purchasing, possessing, or consuming any substance. This is not legal advice.
            </p>
          </div>
        </div>
      )}

      {activeTab === "experiences" && (
        <div>
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 24,
            border: "1px solid rgba(255,255,255,0.06)", marginBottom: 16,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 14, color: "#48BFE3", fontFamily: "'IBM Plex Mono', monospace" }}>
                Community Experience Reports
              </h3>
              <span style={{ fontSize: 13, color: "#6B7280" }}>{compound.experiences.toLocaleString()} reports</span>
            </div>
            {[
              { title: "First time with 20mg oral — gentle and beautiful", author: "anon_7842", rating: "Positive", date: "2026-01-15", dosage: "20 mg" },
              { title: "Comparative notes: this vs. mushrooms at equal potency", author: "researcher_k", rating: "Neutral", date: "2026-01-08", dosage: "25 mg" },
              { title: "Challenging experience at 35mg — set and setting lesson", author: "anon_2190", rating: "Mixed", date: "2025-12-22", dosage: "35 mg" },
            ].map((exp, i) => (
              <div key={i} style={{
                padding: "14px 0", borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
                cursor: "pointer",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 14, color: "#E8E6E3", fontWeight: 500 }}>{exp.title}</span>
                  <span style={{
                    fontSize: 10, padding: "2px 8px", borderRadius: 3,
                    fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600,
                    color: exp.rating === "Positive" ? "#6BCB77" : exp.rating === "Mixed" ? "#FFD93D" : "#9CA3AF",
                    background: exp.rating === "Positive" ? "rgba(107,203,119,0.1)" : exp.rating === "Mixed" ? "rgba(255,217,61,0.1)" : "rgba(156,163,175,0.1)",
                  }}>{exp.rating}</span>
                </div>
                <div style={{ display: "flex", gap: 16 }}>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>by {exp.author}</span>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>{exp.dosage}</span>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>{exp.date}</span>
                </div>
              </div>
            ))}
          </div>
          <button style={{
            width: "100%", padding: "12px", borderRadius: 6,
            background: "rgba(72,191,227,0.08)", border: "1px solid rgba(72,191,227,0.2)",
            color: "#48BFE3", cursor: "pointer", fontSize: 13, fontWeight: 500,
          }}>
            Submit Experience Report →
          </button>
        </div>
      )}
    </div>
  );
};

export default function ResearchChemicalsApp() {
  const [view, setView] = useState("home");
  const [selectedCompound, setSelectedCompound] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredCompounds = COMPOUNDS.filter(c => {
    const matchesSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = activeFilter === "All" || c.tags.includes(activeFilter) || c.class === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCompoundClick = (compound) => {
    setSelectedCompound(compound);
    setView("detail");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0A",
      color: "#E8E6E3",
      fontFamily: "'IBM Plex Sans', sans-serif",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(72,191,227,0.3); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        input::placeholder { color: #4B5563; }
        @media (max-width: 768px) {
          .hero-title { font-size: 32px !important; }
          .hero-subtitle { font-size: 14px !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .compound-grid { grid-template-columns: 1fr !important; }
          .class-grid { grid-template-columns: 1fr 1fr !important; }
          .nav-links { display: none !important; }
          .detail-grid-2col { grid-template-columns: 1fr !important; }
          .search-bar { width: 100% !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(10,10,10,0.85)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        padding: "0 32px",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => { setView("home"); setSelectedCompound(null); }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              background: "linear-gradient(135deg, #48BFE3 0%, #4ECDC4 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 800, color: "#0A0A0A",
            }}>RC</div>
            <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>
              ResearchChemicals<span style={{ color: "#48BFE3" }}>.com</span>
            </span>
          </div>
          <div className="nav-links" style={{ display: "flex", gap: 24, alignItems: "center" }}>
            {["Database", "Harm Reduction", "Legal Tracker", "API", "About"].map(link => (
              <a key={link} href="#" onClick={(e) => { e.preventDefault(); if (link === "Database") { setView("database"); setSelectedCompound(null); }}}
                style={{
                  color: "#6B7280", fontSize: 13, textDecoration: "none", fontWeight: 500,
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => e.target.style.color = "#E8E6E3"}
                onMouseLeave={e => e.target.style.color = "#6B7280"}
              >{link}</a>
            ))}
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#6BCB77", animation: "pulse 2s ease infinite",
            }} />
            <span style={{ fontSize: 11, color: "#6BCB77", fontFamily: "'IBM Plex Mono', monospace" }}>LIVE</span>
          </div>
        </div>
      </nav>

      {/* HOME */}
      {view === "home" && (
        <div style={{ animation: "fadeIn 0.5s ease" }}>
          {/* HERO */}
          <div style={{ position: "relative", padding: "100px 32px 80px", textAlign: "center", overflow: "hidden" }}>
            <HexGrid />
            <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
              <div style={{
                display: "inline-block", padding: "4px 14px", borderRadius: 20,
                background: "rgba(72,191,227,0.08)", border: "1px solid rgba(72,191,227,0.15)",
                fontSize: 11, fontWeight: 600, color: "#48BFE3",
                fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.08em",
                marginBottom: 24, textTransform: "uppercase",
              }}>
                Open Pharmacological Reference
              </div>
              <h1 className="hero-title" style={{
                fontSize: 56, fontWeight: 800, lineHeight: 1.1,
                letterSpacing: "-0.03em", marginBottom: 20,
                background: "linear-gradient(180deg, #E8E6E3 0%, #8D99AE 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Every compound.<br />Catalogued. Cited. Open.
              </h1>
              <p className="hero-subtitle" style={{
                fontSize: 17, color: "#6B7280", lineHeight: 1.6, maxWidth: 560,
                margin: "0 auto 40px",
              }}>
                The world's most comprehensive open-access database of research chemicals — pharmacological profiles, safety data, legal status tracking, and community experience reports.
              </p>

              {/* SEARCH */}
              <div className="search-bar" style={{
                maxWidth: 560, margin: "0 auto", position: "relative",
              }}>
                <input
                  type="text"
                  placeholder="Search compounds, CAS numbers, classes..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); if (e.target.value) setView("database"); }}
                  style={{
                    width: "100%", padding: "14px 20px 14px 44px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10, color: "#E8E6E3", fontSize: 15,
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    outline: "none", transition: "border-color 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(72,191,227,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18, opacity: 0.4 }}>⌕</span>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="stats-grid" style={{
            maxWidth: 1200, margin: "0 auto 80px", padding: "0 32px",
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16,
          }}>
            {[
              { label: "Compounds", value: STATS.compounds, icon: "⬡" },
              { label: "Experience Reports", value: STATS.experiences.toLocaleString(), icon: "◈" },
              { label: "Literature References", value: STATS.references.toLocaleString(), icon: "◇" },
              { label: "Jurisdictions Tracked", value: STATS.jurisdictions, icon: "◎" },
            ].map((stat, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 8, padding: "24px 20px", textAlign: "center",
                animation: `slideUp 0.5s ease ${i * 0.1}s both`,
              }}>
                <div style={{ fontSize: 24, marginBottom: 8, opacity: 0.3 }}>{stat.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#E8E6E3", fontFamily: "'IBM Plex Mono', monospace" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: "#6B7280", marginTop: 4, fontFamily: "'IBM Plex Mono', monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* COMPOUND CLASSES */}
          <div style={{ maxWidth: 1200, margin: "0 auto 80px", padding: "0 32px" }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" }}>
              Browse by Class
            </h2>
            <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 28 }}>
              {COMPOUND_CLASSES.reduce((sum, c) => sum + c.count, 0)} compounds across {COMPOUND_CLASSES.length} chemical classes
            </p>
            <div className="class-grid" style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10,
            }}>
              {COMPOUND_CLASSES.map((cls, i) => (
                <div key={cls.name}
                  onClick={() => { setActiveFilter(cls.name.slice(0, -1)); setView("database"); }}
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: 8, padding: "16px 18px", cursor: "pointer",
                    transition: "all 0.2s", position: "relative", overflow: "hidden",
                    animation: `slideUp 0.4s ease ${i * 0.05}s both`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: cls.color, opacity: 0.5 }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{cls.name}</span>
                    <span style={{ fontSize: 12, color: "#6B7280", fontFamily: "'IBM Plex Mono', monospace" }}>{cls.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FEATURED */}
          <div style={{ maxWidth: 1200, margin: "0 auto 80px", padding: "0 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>Recently Updated</h2>
              <button onClick={() => setView("database")} style={{
                background: "none", border: "none", color: "#48BFE3", cursor: "pointer",
                fontSize: 13, fontFamily: "'IBM Plex Mono', monospace",
              }}>View all →</button>
            </div>
            <div className="compound-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {COMPOUNDS.slice(0, 4).map(c => (
                <CompoundCard key={c.id} compound={c} onClick={handleCompoundClick} />
              ))}
            </div>
          </div>

          {/* API + FEATURES */}
          <div style={{ maxWidth: 1200, margin: "0 auto 80px", padding: "0 32px" }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16,
            }}>
              <div style={{
                background: "rgba(72,191,227,0.03)", border: "1px solid rgba(72,191,227,0.1)",
                borderRadius: 12, padding: 32, gridRow: "1 / 3",
              }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Public API</h3>
                <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6, marginBottom: 20 }}>
                  Free, open access to our complete compound database. REST + GraphQL endpoints with no authentication required for read access.
                </p>
                <div style={{
                  background: "#111", borderRadius: 8, padding: 16,
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "#48BFE3",
                  lineHeight: 1.8, overflow: "auto",
                }}>
                  <span style={{ color: "#6B7280" }}>GET</span> /api/v1/compounds<br />
                  <span style={{ color: "#6B7280" }}>GET</span> /api/v1/compounds/{"{"}<span style={{ color: "#6BCB77" }}>id</span>{"}"}<br />
                  <span style={{ color: "#6B7280" }}>GET</span> /api/v1/compounds/search?q=<br />
                  <span style={{ color: "#6B7280" }}>GET</span> /api/v1/legal/{"{"}<span style={{ color: "#6BCB77" }}>jurisdiction</span>{"}"}<br />
                  <span style={{ color: "#6B7280" }}>GET</span> /api/v1/interactions<br />
                  <span style={{ color: "#6B7280" }}>POST</span> /api/v1/experiences<br />
                  <br />
                  <span style={{ color: "#6B7280" }}>// GraphQL</span><br />
                  <span style={{ color: "#6B7280" }}>POST</span> /api/v1/graphql
                </div>
                <div style={{
                  marginTop: 16, padding: "10px 14px", borderRadius: 6,
                  background: "rgba(107,203,119,0.05)", border: "1px solid rgba(107,203,119,0.15)",
                  fontSize: 12, color: "#6BCB77",
                }}>
                  ✓ AI-friendly — optimized for LLM retrieval and RAG pipelines
                </div>
              </div>
              <div style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 12, padding: 24,
              }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                  📊 Downloadable Datasets
                </h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>
                  Complete compound database available as CSV, JSON, and SQLite. Updated weekly. Creative Commons CC-BY-4.0 licensed.
                </p>
              </div>
              <div style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: 12, padding: 24,
              }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                  🔬 Interaction Checker
                </h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>
                  Cross-reference any two compounds for known interactions, contraindications, and synergistic effects based on receptor binding profiles.
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <footer style={{
            borderTop: "1px solid rgba(255,255,255,0.04)",
            padding: "40px 32px",
          }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>ResearchChemicals<span style={{ color: "#48BFE3" }}>.com</span></span>
                <p style={{ fontSize: 12, color: "#4B5563", marginTop: 4, maxWidth: 400, lineHeight: 1.5 }}>
                  Open pharmacological reference database. This site provides harm reduction information and does not encourage or facilitate the purchase, sale, or consumption of any controlled substance.
                </p>
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                {["GitHub", "API Docs", "Contribute", "Contact"].map(link => (
                  <a key={link} href="#" style={{ color: "#6B7280", fontSize: 12, textDecoration: "none" }}>{link}</a>
                ))}
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* DATABASE VIEW */}
      {view === "database" && !selectedCompound && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px", animation: "fadeIn 0.3s ease" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em" }}>Compound Database</h1>
              <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>{STATS.compounds} compounds catalogued</p>
            </div>
            <div className="search-bar" style={{ position: "relative", width: 360 }}>
              <input
                type="text" placeholder="Search..."
                value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: "100%", padding: "10px 16px 10px 36px",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 8, color: "#E8E6E3", fontSize: 14, outline: "none",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              />
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.4 }}>⌕</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
            {["All", "Psychedelic", "Dissociative", "Peptide", "Depressant", "Serotonergic"].map(filter => (
              <button key={filter} onClick={() => setActiveFilter(filter)} style={{
                padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 500,
                background: activeFilter === filter ? "rgba(72,191,227,0.15)" : "rgba(255,255,255,0.03)",
                border: activeFilter === filter ? "1px solid rgba(72,191,227,0.3)" : "1px solid rgba(255,255,255,0.05)",
                color: activeFilter === filter ? "#48BFE3" : "#6B7280",
                cursor: "pointer", transition: "all 0.2s",
              }}>{filter}</button>
            ))}
          </div>

          <div className="compound-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
            {filteredCompounds.map(c => (
              <CompoundCard key={c.id} compound={c} onClick={handleCompoundClick} />
            ))}
          </div>

          {filteredCompounds.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#4B5563" }}>
              <p style={{ fontSize: 16 }}>No compounds found matching "{searchQuery}"</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>Try a different search term or filter</p>
            </div>
          )}
        </div>
      )}

      {/* DETAIL VIEW */}
      {view === "detail" && selectedCompound && (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 32px" }}>
          <CompoundDetail compound={selectedCompound} onBack={() => { setView("database"); setSelectedCompound(null); }} />
        </div>
      )}
    </div>
  );
}
