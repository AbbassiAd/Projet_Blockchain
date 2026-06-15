import React, { useState, useEffect } from "react";
import { getContrat, messageErreur, fautCompte } from "../utils/web3Errors";

function Exercice8({ web3, contracts, account, setTxInfo, notify }) {
  const [montant, setMontant] = useState(0);
  const [solde, setSolde] = useState(null);

  async function pay() {
    const c = getContrat(contracts, "Payment");
    if (!c || !fautCompte(account, notify)) return;
    try {
      const r = await c.methods.receivePayment().send({ from: account, value: montant });
      setTxInfo(r);
      load();
      notify("Dépôt validé", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function withdraw() {
    const c = getContrat(contracts, "Payment");
    if (!c || !fautCompte(account, notify)) return;
    try {
      const r = await c.methods.withdraw().send({ from: account });
      setTxInfo(r);
      load();
      notify("Retrait réussi", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function load() {
    const c = getContrat(contracts, "Payment");
    if (!web3 || !c) return;
    try {
      const b = await web3.eth.getBalance(c.options.address);
      setSolde(b);
    } catch (e) {}
  }

  useEffect(() => { if (web3 && contracts) load(); }, [web3, contracts]);

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 08</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Système de Coffre-Fort</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="hud-card p-10 flex flex-col justify-between relative overflow-hidden group">
          <div className="scan-line" />
          <div className="space-y-10 relative z-10">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center font-black animate-pulse shadow-glow">VAULT</div>
                <h3 className="text-xl font-black dark:text-white tracking-widest uppercase">Entrée de Fonds</h3>
             </div>

             <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tampon d'Entrée (Wei)</label>
                   <span className="text-[9px] font-bold text-brand-400 font-mono tracking-tighter italic">ETH_NATIVE_STREAM</span>
                </div>
                <div className="relative">
                   <input type="number" min="0" value={montant} onChange={(e) => setMontant(e.target.value)} className="cyber-input h-24 px-10 text-4xl shadow-inner border-brand-500/20" />
                   <div className="absolute top-1/2 -translate-y-1/2 right-10 flex flex-col items-end opacity-20">
                      <span className="text-xs font-black text-white leading-none">RÉSEAU</span>
                      <span className="text-xs font-black text-white leading-none">PROTOCOLE</span>
                   </div>
                </div>
                <button onClick={pay} className="btn-cyber w-full h-20 text-lg shadow-cyber uppercase">Initialiser le Dépôt</button>
             </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-white/5 flex items-center justify-between relative z-10">
             <div className="flex gap-4">
                <div className="h-10 w-px bg-slate-200 dark:bg-white/10" />
                <div>
                   <p className="text-[10px] font-black dark:text-white uppercase leading-none">Couche de Sécurité</p>
                   <p className="text-[9px] font-medium text-slate-400 italic">Accès restreint au bénéficiaire</p>
                </div>
             </div>
             <button onClick={withdraw} className="group flex items-center gap-3 px-8 h-14 rounded-2xl bg-rose-500 text-white font-black text-[10px] uppercase tracking-widest hover:bg-rose-600 transition-all shadow-xl shadow-rose-500/20 uppercase">
                Terminer & Retirer
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
             </button>
          </div>
        </div>

        <div className="space-y-8 flex flex-col">
           <div className="hud-card flex-1 bg-slate-900 p-12 text-center flex flex-col justify-center items-center relative group overflow-hidden border-none shadow-[0_0_100px_rgba(0,0,0,0.5)]">
              <div className="absolute inset-0 bg-brand-500/5 group-hover:bg-brand-500/10 transition-colors duration-1000" />
              
              <div className="absolute w-[400px] h-[400px] border border-brand-500/10 rounded-full animate-orbit pointer-events-none opacity-20" />
              <div className="absolute w-[300px] h-[300px] border border-brand-500/20 rounded-full animate-spin-slow pointer-events-none opacity-10" />
              
              <div className="relative z-10 space-y-4">
                 <div className="inline-block px-4 py-1 bg-brand-500/10 border border-brand-500/20 rounded text-[9px] font-black text-brand-500 tracking-[0.5em] mb-4 uppercase">
                    CAPITALISATION TOTALE DU COFFRE
                 </div>
                 <div className="text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-brand-300 via-brand-500 to-indigo-600 font-mono tracking-tighter leading-none">
                    {solde !== null ? Number(solde).toLocaleString() : "00.00"}
                 </div>
                 <div className="flex items-center justify-center gap-3 mt-4">
                    <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                    <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest uppercase">Réserve Globale Wei</span>
                 </div>
              </div>
              
              <div className="absolute bottom-6 left-6 text-[8px] font-bold text-slate-700 uppercase tracking-widest uppercase">Actualisé: il y a 15s</div>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="hud-card p-6 bg-emerald-500/5 border-emerald-500/10">
                 <span className="text-[10px] font-black text-emerald-500 uppercase">Noeud d'Entrée</span>
                 <p className="text-xl font-black dark:text-white mt-1 uppercase">Actif</p>
              </div>
              <div className="hud-card p-6 bg-rose-500/5 border-rose-500/10">
                 <span className="text-[10px] font-black text-rose-500 uppercase">Lien de Retrait</span>
                 <p className="text-xl font-black dark:text-white mt-1 uppercase">Sécurisé</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Exercice8;
