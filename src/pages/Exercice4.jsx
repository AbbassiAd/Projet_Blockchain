import React, { useState } from "react";
import { getContrat, messageErreur } from "../utils/web3Errors";

function Exercice4({ contracts, notify }) {
  const [val, setVal] = useState(0);
  const [res, setRes] = useState(null);

  async function check() {
    const c = getContrat(contracts, "Exercice4_Positive");
    if (!c) return;
    try {
      const r = await c.methods.estPositif(val).call();
      setRes(r);
      notify("Analyse de polarité terminée", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 04</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Analyseur de Polarisation</h2>
      </div>

      <div className="hud-card p-12 lg:p-20 relative overflow-hidden text-center bg-slate-900 border-none group">
         <div className="scan-line" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />
         
         <div className="max-w-md mx-auto space-y-10 relative z-10">
            <div className="space-y-4">
              <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.4em]">Registre d'Entrée [I-04]</span>
              <input type="number" value={val} onChange={(e) => setVal(e.target.value)} className="w-full h-32 text-center text-8xl font-black rounded-[3rem] bg-black/40 border-4 border-white/5 text-brand-400 outline-none focus:border-brand-500 transition-all font-mono shadow-2xl" />
            </div>
            <button onClick={check} className="btn-cyber h-20 w-full text-lg uppercase">Analyser la Polarité</button>
         </div>

         {res !== null && (
           <div className={`mt-16 p-10 rounded-[3rem] border-2 transition-all duration-700 animate-soft-pop ${res ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-glow shadow-emerald-500/20" : "bg-rose-500/10 border-rose-500/50 text-rose-400 shadow-glow shadow-rose-500/20"}`}>
              <div className="text-sm font-black uppercase tracking-[0.5em] mb-4">Réponse de Diagnostic</div>
              <div className="text-5xl font-black italic tracking-tighter uppercase leading-none">
                 {res ? "Signal Positif détecté" : "Signal Négatif / Nul"}
              </div>
              <div className="mt-6 flex justify-center gap-2">
                 {[...Array(5)].map((_, i) => <div key={i} className={`w-8 h-1 rounded-full ${res ? "bg-emerald-500" : "bg-rose-500"} opacity-20`} />)}
              </div>
           </div>
         )}
      </div>
    </div>
  );
}

export default Exercice4;
