import React, { useState } from "react";
import { getContrat, messageErreur, fautCompte } from "../utils/web3Errors";

function Exercice6({ contracts, account, setTxInfo, notify }) {
  const [val, setVal] = useState(0);
  const [idx, setIdx] = useState(0);
  const [el, setEl] = useState(null);
  const [list, setList] = useState([]);
  const [sum, setSum] = useState(null);

  async function add() {
    const c = getContrat(contracts, "Exercice6_ListeNombres");
    if (!c || !fautCompte(account, notify)) return;
    try {
      const r = await c.methods.ajouterNombre(val).send({ from: account });
      setTxInfo(r); load();
      notify("Nombre ajouté avec succès", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function get() {
    const c = getContrat(contracts, "Exercice6_ListeNombres");
    if (!c) return;
    try {
      const v = await c.methods.getElement(idx).call(); setEl(v);
      notify("Lecture indexée réussie", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function load() {
    const c = getContrat(contracts, "Exercice6_ListeNombres");
    if (!c) return;
    try {
      const v = await c.methods.afficheTableau().call(); setList(v);
      notify("Tableau synchronisé", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function calc() {
    const c = getContrat(contracts, "Exercice6_ListeNombres");
    if (!c) return;
    try {
      const v = await c.methods.calculerSomme().call(); setSum(v);
      notify("Somme calculée", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 06</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Mémoire Vectorielle</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
           <div className="hud-card p-8 space-y-10 relative">
              <div className="scan-line" />
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-4">Écrire dans le Tampon</span>
                <div className="flex gap-4">
                   <input type="number" value={val} onChange={(e) => setVal(e.target.value)} className="flex-1 h-14 px-5 rounded-xl bg-slate-100 dark:bg-noir-950 border-2 border-slate-200 dark:border-white/5 font-mono font-bold dark:text-white shadow-inner" />
                   <button onClick={add} className="btn-cyber h-14 px-8 uppercase">Ajouter</button>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 dark:border-white/5">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none block mb-4">Lire un Offset Spécifique</span>
                <div className="flex gap-4">
                   <input type="number" min="0" value={idx} onChange={(e) => setIdx(e.target.value)} className="flex-1 h-14 px-5 rounded-xl bg-slate-100 dark:bg-noir-950 border-2 border-slate-200 dark:border-white/5 font-mono font-bold dark:text-white shadow-inner" />
                   <button onClick={get} className="btn-cyber h-14 px-8 uppercase">Chercher</button>
                </div>
                {el !== null && (
                   <div className="mt-4 p-6 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-center animate-soft-pop relative overflow-hidden">
                      <div className="scan-line opacity-20" />
                      <p className="text-[9px] font-black text-brand-500 uppercase tracking-widest mb-1">Valeur récupérée</p>
                      <p className="text-4xl font-black text-brand-600 dark:text-brand-400 font-mono tracking-tighter">{el}</p>
                   </div>
                )}
              </div>
           </div>

           <div className="hud-card p-8 bg-slate-900 border-none group">
              <div className="flex justify-between items-center mb-6">
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Unité de Réduction</span>
                 <div className="w-2 h-2 rounded-full bg-brand-500 group-hover:animate-ping" />
              </div>
              <button onClick={calc} className="w-full h-14 rounded-xl border border-white/5 text-[10px] font-black uppercase text-brand-400 hover:bg-white/5 transition mb-6">Exécuter l'agrégation</button>
              <div className="text-right">
                 <p className="text-[9px] font-black text-slate-600 uppercase">Somme Totale Alpha</p>
                 <p className="text-5xl font-black text-white font-mono tracking-tighter leading-none">{sum || "0x00"}</p>
              </div>
           </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
           <div className="hud-card flex-1 p-8 bg-black/20 border-white/5 backdrop-blur-3xl flex flex-col">
              <div className="flex justify-between items-center mb-8">
                 <div className="space-y-1">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none block">Visualiseur de Mémoire</span>
                    <h4 className="text-xl font-black dark:text-white uppercase leading-none">Vecteur On-Chain</h4>
                 </div>
                 <button onClick={load} className="text-[9px] font-black text-brand-500 uppercase tracking-widest border-b border-brand-500/50 hover:text-brand-400 transition-colors uppercase">Synchroniser</button>
              </div>

              <div className="flex-1 bg-black/40 rounded-[2.5rem] p-10 border-2 border-white/5 border-dashed relative overflow-hidden overflow-y-auto max-h-[500px]">
                 <div className="absolute inset-0 opacity-[0.02] [background-size:20px_20px] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)]" />
                 {list.length > 0 ? (
                   <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 relative z-10">
                      {list.map((v, i) => (
                        <div key={i} className="group aspect-square rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center relative hover:border-brand-500 transition-all duration-300">
                           <span className="text-[8px] font-bold text-slate-600 absolute top-2 left-3">[{i}]</span>
                           <span className="text-xl font-black text-white font-mono">{v}</span>
                           <div className="absolute inset-0 bg-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                        </div>
                      ))}
                   </div>
                 ) : (
                   <div className="h-64 flex flex-col items-center justify-center text-slate-600 gap-4">
                      <div className="w-12 h-12 border-2 border-current border-t-brand-500 rounded-full animate-spin" />
                      <p className="text-[10px] font-black uppercase tracking-widest">Aucun Segment Actif</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Exercice6;
