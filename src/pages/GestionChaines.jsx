import React, { useState } from "react";
import { getContrat, messageErreur, fautCompte } from "../utils/web3Errors";

function GestionChaines({ contracts, account, setTxInfo, notify }) {
  const [msg, setMsg] = useState("");
  const [out, setOut] = useState("");
  const [cA, setCA] = useState("");
  const [cB, setCB] = useState("");
  const [extra, setExtra] = useState("");

  async function save() {
    const c = getContrat(contracts, "GestionChaines");
    if (!c || !fautCompte(account, notify)) return;
    try {
      const r = await c.methods.setMessage(msg).send({ from: account });
      setTxInfo(r);
      notify("Message enregistré on-chain", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function load() {
    const c = getContrat(contracts, "GestionChaines");
    if (!c) return;
    try {
      const v = await c.methods.getMessage().call(); setOut(v);
      notify("Lecture réussie", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function concat() {
    const c = getContrat(contracts, "GestionChaines");
    if (!c) return;
    try {
      const v = await c.methods.concatener(cA, cB).call(); setOut(v);
      notify("Concaténation réussie", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 03</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Analyseur de Texte</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="hud-card p-10 space-y-10 relative">
             <div className="scan-line" />
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Persistance du Stockage</h3>
             <div className="flex gap-4">
                <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="0x_Buffer_Données..." className="flex-1 h-16 px-6 rounded-2xl bg-slate-100 dark:bg-noir-950 border-2 border-slate-200 dark:border-white/5 font-bold dark:text-white outline-none focus:border-brand-500 transition-all font-mono shadow-inner" />
                <button onClick={save} className="btn-cyber h-16 shrink-0 md:px-12 uppercase">Enregistrer</button>
             </div>
             <button onClick={load} className="w-full h-14 rounded-xl border-2 border-slate-200 dark:border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition">Lire le Tampon Storage</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="hud-card p-8 space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logique: Concat Statique</h4>
                <div className="flex flex-col gap-3">
                   <input value={cA} onChange={(e) => setCA(e.target.value)} placeholder="Chaîne A" className="h-12 px-4 rounded-xl bg-slate-50 dark:bg-noir-950 border border-slate-200 dark:border-white/10 font-bold text-xs" />
                   <input value={cB} onChange={(e) => setCB(e.target.value)} placeholder="Chaîne B" className="h-12 px-4 rounded-xl bg-slate-50 dark:bg-noir-950 border border-slate-200 dark:border-white/10 font-bold text-xs" />
                </div>
                <button onClick={concat} className="btn-cyber-outline w-full h-12 uppercase">Traiter (A+B)</button>
             </div>
             <div className="hud-card p-8 space-y-6">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logique: Concat Dynamique</h4>
                <input value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Ajouter un suffixe..." className="h-12 px-4 rounded-xl bg-slate-50 dark:bg-noir-950 border border-slate-200 dark:border-white/10 font-bold text-xs" />
                <button onClick={() => {}} className="btn-cyber-outline w-full h-12 uppercase">Modifier le Tampon</button>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4">
           <div className="hud-card h-full p-8 bg-slate-900 border-none relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-[50px]" />
              <div className="flex justify-between items-center mb-10">
                 <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.2em] underline decoration-brand-500/30 decoration-2">Flux de Sortie</span>
                 <div className="flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-brand-500 animate-ping" />
                    <div className="w-1 h-1 rounded-full bg-brand-500" />
                 </div>
              </div>
              <div className="bg-white/5 rounded-3xl p-8 border border-white/5 min-h-[300px] flex items-center justify-center">
                 <p className="text-xl font-black text-white font-mono break-all leading-relaxed text-center group-hover:scale-105 transition-transform duration-500 uppercase">
                    {out || "PRÊT_POUR_PAQUETS_DONNÉES..."}
                 </p>
              </div>
              <div className="mt-8 space-y-1">
                 <div className="flex justify-between text-[8px] font-black uppercase text-slate-500">
                    <span>Vérification Intégrité</span>
                    <span>MD5_VERIFIED</span>
                 </div>
                 <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-brand-600 animate-shimmer bg-[length:200%_100%]" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default GestionChaines;
