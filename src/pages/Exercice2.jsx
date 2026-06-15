import React, { useState } from "react";
import { getContrat, messageErreur } from "../utils/web3Errors";

function Exercice2({ contracts, notify }) {
  const [ether, setEther] = useState(0);
  const [wei, setWei] = useState(0);
  const [res, setRes] = useState(null);

  async function toWei() {
    const c = getContrat(contracts, "Exercice2_Convertisseur");
    if (!c) return;
    try {
      const v = await c.methods.etherEnWei(ether).call();
      setRes({ v, u: "WEI" });
      notify("Conversion Ether → Wei réussie", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function toEth() {
    const c = getContrat(contracts, "Exercice2_Convertisseur");
    if (!c) return;
    try {
      const v = await c.methods.weiEnEther(wei).call();
      setRes({ v, u: "ETHER" });
      notify("Conversion Wei → Ether réussie", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 02</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Convertisseur de Métriques</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="hud-card p-10 space-y-10 group">
          <div className="scan-line" />
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center font-black">E</div>
             <h3 className="text-xl font-black dark:text-white uppercase">Ether &rarr; Wei</h3>
          </div>
          <div className="space-y-4">
            <input type="number" min="0" value={ether} onChange={(e) => setEther(e.target.value)} className="cyber-input h-20 text-3xl px-8 shadow-inner" placeholder="0.00" />
            <button onClick={toWei} className="btn-cyber w-full h-16">Lancer le Calcul</button>
          </div>
        </div>

        <div className="hud-card p-10 space-y-10 group">
          <div className="scan-line" style={{ animationDelay: '1s' }} />
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center font-black">W</div>
             <h3 className="text-xl font-black dark:text-white uppercase">Wei &rarr; Ether</h3>
          </div>
          <div className="space-y-4">
            <input type="number" min="0" value={wei} onChange={(e) => setWei(e.target.value)} className="cyber-input h-20 text-3xl px-8 shadow-inner" placeholder="000..." />
            <button onClick={toEth} className="btn-cyber w-full h-16">Lancer le Calcul</button>
          </div>
        </div>
      </div>

      {res && (
        <div className="hud-card p-12 bg-slate-900 border-none text-center relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/20 rounded-full blur-[60px] group-hover:scale-150 transition-transform" />
           <p className="inline-block px-4 py-1 bg-brand-500/10 border border-brand-500/20 rounded text-[9px] font-black text-brand-500 tracking-[0.5em] mb-6 uppercase">RÉSULTAT_TAMPON_CONVERSION</p>
           <div className="flex flex-col items-center gap-4">
              <div className="text-6xl md:text-8xl font-black text-white tracking-tighter break-all font-mono leading-none">{res.v}</div>
              <div className="px-6 py-2 rounded-full border border-brand-500/30 text-brand-400 font-black text-xs tracking-[0.3em] uppercase">{res.u}</div>
           </div>
        </div>
      )}
    </div>
  );
}

export default Exercice2;
