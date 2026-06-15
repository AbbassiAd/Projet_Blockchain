import React, { useState } from "react";
import { getContrat, messageErreur } from "../utils/web3Errors";

function Exercice5({ contracts, notify }) {
  const [val, setVal] = useState(0);
  const [isEven, setIsEven] = useState(null);

  async function check() {
    const c = getContrat(contracts, "Exercice5_Parite");
    if (!c) return;
    try {
      const r = await c.methods.estPair(val).call();
      setIsEven(r);
      notify("Vérification de parité terminée", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 05</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Solveur de Parité Binaire</h2>
      </div>

      <div className="hud-card p-10 lg:p-16 space-y-12 relative overflow-hidden bg-slate-900 border-none group">
         <div className="scan-line" />
         <div className="max-w-md mx-auto space-y-10 text-center relative z-10">
            <div className="space-y-2">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Tampon d'Entrée</span>
               <input type="number" value={val} onChange={(e) => setVal(e.target.value)} className="w-full h-24 text-center text-6xl font-black rounded-3xl bg-black/40 border-2 border-white/5 text-white outline-none focus:border-brand-500 transition-all font-mono" />
            </div>
            <button onClick={check} className="btn-cyber w-full h-20 text-lg uppercase">Calculer la Parité</button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className={`p-10 rounded-[3rem] border-4 transition-all duration-700 flex flex-col items-center justify-center gap-4 ${isEven === true ? "bg-brand-500/10 border-brand-500 text-brand-400 shadow-glow scale-105" : "bg-white/5 border-white/5 text-slate-700 scale-95 opacity-40 grayscale"}`}>
               <div className="text-sm font-black tracking-widest uppercase">État Pair</div>
               <div className="text-5xl font-black italic tracking-tighter">0x_PAIR</div>
               <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-current" />)}
               </div>
            </div>
            <div className={`p-10 rounded-[3rem] border-4 transition-all duration-700 flex flex-col items-center justify-center gap-4 ${isEven === false ? "bg-brand-500/10 border-brand-500 text-brand-400 shadow-glow scale-105" : "bg-white/5 border-white/5 text-slate-700 scale-95 opacity-40 grayscale"}`}>
               <div className="text-sm font-black tracking-widest uppercase">État Impair</div>
               <div className="text-5xl font-black italic tracking-tighter">0x_IMPAIR</div>
               <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-current opacity-30" />)}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

export default Exercice5;
