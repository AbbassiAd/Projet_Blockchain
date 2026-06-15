import React, { useState } from "react";
import { getContrat, messageErreur } from "../utils/web3Errors";

function Exercice1({ contracts, notify }) {
  const [r1, setR1] = useState(null);
  const [r2, setR2] = useState(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  async function call1() {
    const c = getContrat(contracts, "Exercice1_Operations");
    if (!c) return;
    try {
      const v = await c.methods.addition1().call();
      setR1(v);
      notify("Opération de stockage réussie", "success");
    } catch (e) {
      notify(messageErreur(e), "error");
    }
  }

  async function call2() {
    const c = getContrat(contracts, "Exercice1_Operations");
    if (!c) return;
    try {
      const v = await c.methods.addition2(x, y).call();
      setR2(v);
      notify("Calcul pure réussi", "success");
    } catch (e) {
      notify(messageErreur(e), "error");
    }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      {/* Header HUD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-l-4 border-brand-500 pl-8 py-2">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 01</p>
          <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Moteur Arithmétique</h2>
        </div>
        <div className="flex gap-4">
           <div className="bg-slate-100 dark:bg-white/5 p-4 rounded-xl border border-slate-200 dark:border-white/5">
              <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Type de Donnée</span>
              <span className="text-xs font-bold text-brand-600 dark:text-brand-300">SOLIDITY STORAGE</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Console */}
        <div className="lg:col-span-8">
          <div className="hud-card p-10 space-y-10 relative">
            <div className="scan-line" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-4">
               <span className="h-px bg-slate-200 dark:bg-white/10 flex-1" />
               Tampons d'Entrée Manuels
               <span className="h-px bg-slate-200 dark:bg-white/10 flex-1" />
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Registre X</label>
                    <span className="data-badge text-brand-500 font-mono">uint256</span>
                  </div>
                  <input type="number" value={x} onChange={(e) => setX(e.target.value)} className="cyber-input h-20 text-3xl px-8 shadow-inner" />
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Registre Y</label>
                    <span className="data-badge text-brand-500 font-mono">uint256</span>
                  </div>
                  <input type="number" value={y} onChange={(e) => setY(e.target.value)} className="cyber-input h-20 text-3xl px-8 shadow-inner" />
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
               <button onClick={call1} className="btn-cyber h-20 group relative overflow-hidden">
                 <span className="relative z-10">Exécuter Addition 1</span>
                 <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
               </button>
               <button onClick={call2} className="btn-cyber h-20 group relative overflow-hidden">
                 <span className="relative z-10">Exécuter Addition 2</span>
                 <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
               </button>
            </div>
          </div>
        </div>

        {/* Diagnostic Output */}
        <div className="lg:col-span-4 space-y-6">
          <div className="hud-card p-8 bg-brand-500/5 border-brand-500/20 relative">
             <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-brand-500 animate-ping" />
             <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-6">Réponse Tampon [S1]</p>
             <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Résultat Stocké (Storage)</span>
                <div className="text-6xl font-black dark:text-white font-mono tracking-tighter">
                   {r1 !== null ? String(r1).padStart(2, '0') : "---"}
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-brand-500/10 flex justify-between">
                <span className="text-[9px] font-black text-slate-500 uppercase">Intégrité</span>
                <span className="text-[9px] font-black text-emerald-500 uppercase">Vérifiée</span>
             </div>
          </div>

          <div className="hud-card p-8 bg-slate-900 border-none relative group overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 blur-2xl group-hover:scale-150 transition-transform" />
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Réponse Tampon [P1]</p>
             <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-500 uppercase">Résultat Pure (Memory)</span>
                <div className="text-6xl font-black text-brand-400 font-mono tracking-tighter">
                   {r2 !== null ? String(r2).padStart(2, '0') : "---"}
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-white/5 flex justify-between">
                <span className="text-[9px] font-black text-slate-500 uppercase">Latence</span>
                <span className="text-[9px] font-black text-brand-400 uppercase">0.02 ms</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Exercice1;
