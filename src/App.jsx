import React, { useState } from "react";
import { Activity, GitBranch, Stethoscope, HeartPulse, Waves, ArrowUpRight, Heart } from "lucide-react";
import AppVenosoProfundo from "./AppVenosoProfundo";
import AppMapeamento from "./AppMapeamento";
import AppCarotidasVertebrais from "./AppCarotidasVertebrais";
import AppArterialMMII from "./AppArterialMMII";
import AppVenosoCervical from "./AppVenosoCervical";
import AppVenosoMMSS from "./AppVenosoMMSS";
import AppArterialMMSS from "./AppArterialMMSS";

/* ============================================================
   CASCA COM ABAS — LAUDOS VASCULARES
   Cada laudo (Doppler Venoso Profundo / Mapeamento Venoso /
   Carótidas e Vertebrais / Arterial de MMII / Venoso Cervical /
   Venoso Profundo MMSS / Arterial de MMSS) roda como um app React totalmente
   independente, com seu próprio estado (paciente, data, achados).
   A troca de aba não reseta nem compartilha dados entre eles —
   cada um mantém o que já foi preenchido enquanto a página não
   é recarregada.
   ============================================================ */

const COLORS = {
  bg: "#FDFCFA",
  panel: "#FFFFFF",
  border: "#E3DFD9",
  borderLight: "#D8D3CB",
  text: "#1B2942",
  textMuted: "#5C6B85",
  accent: "#7A2036",
  accentDim: "#F3E3E6",
};

const TABS = [
  { key: "mapeamento", label: "Mapeamento Venoso", icon: GitBranch, Component: AppMapeamento },
  { key: "carotidas", label: "Carótidas e Vertebrais", icon: Stethoscope, Component: AppCarotidasVertebrais },
  { key: "cervical", label: "Venoso Cervical", icon: Waves, Component: AppVenosoCervical },
  { key: "mmss", label: "Venoso Profundo MMSS", icon: ArrowUpRight, Component: AppVenosoMMSS },
  { key: "arterialmmss", label: "Arterial de MMSS", icon: Heart, Component: AppArterialMMSS },
  { key: "profundo", label: "Venoso Profundo MMII", icon: Activity, Component: AppVenosoProfundo },
  { key: "arterial", label: "Arterial de MMII", icon: HeartPulse, Component: AppArterialMMII },
];


/* Evita tela em branco: se uma aba falhar ao renderizar, mostra o erro
   (e o resto do app continua funcionando). */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("Erro na aba", this.props.name, error, info);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ margin: 16, padding: 16, borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.panel, color: COLORS.text, fontSize: 13 }}>
        <div style={{ fontWeight: 700, color: "#B23A3A", marginBottom: 6 }}>
          Erro ao exibir "{this.props.name}"
        </div>
        <div style={{ marginBottom: 10, color: COLORS.textMuted, wordBreak: "break-word" }}>
          {String(this.state.error && this.state.error.message ? this.state.error.message : this.state.error)}
        </div>
        <button
          onClick={() => this.setState({ error: null })}
          style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: COLORS.accent, color: "#FDFCFA", fontWeight: 700, cursor: "pointer" }}
        >
          Tentar novamente
        </button>
      </div>
    );
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState("mapeamento");

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "rgba(253,252,250,0.97)",
          backdropFilter: "blur(8px)",
          borderBottom: `1px solid ${COLORS.border}`,
          padding: "10px 14px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  flex: "1 1 140px",
                  padding: "10px 8px",
                  borderRadius: 9,
                  border: `1.5px solid ${active ? COLORS.accent : COLORS.borderLight}`,
                  background: active ? COLORS.accentDim : "transparent",
                  color: active ? COLORS.accent : COLORS.textMuted,
                  fontWeight: 700,
                  fontSize: 12.5,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cada aba fica montada em uma div própria — trocar de aba apenas
          esconde/mostra via CSS, preservando o estado de ambos os formulários
          (nada é desmontado, então não há perda de dados ao alternar). */}
      {TABS.map((tab) => (
        <div key={tab.key} style={{ display: activeTab === tab.key ? "block" : "none" }}>
          <ErrorBoundary name={tab.label}>
            <tab.Component />
          </ErrorBoundary>
        </div>
      ))}
    </div>
  );
}
