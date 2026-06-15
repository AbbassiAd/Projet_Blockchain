import React, { useState, useEffect } from "react";
import { getContrat, messageErreur, fautCompte } from "../utils/web3Errors";

function Exercice7({ contracts, account, setTxInfo, notify }) {
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);
  const [coords, setCoords] = useState(null);
  const [surface, setSurface] = useState(null);
  const [typeInfo, setTypeInfo] = useState(null);
  const [dim, setDim] = useState(null);

  async function load() {
    const c = getContrat(contracts, "Rectangle");
    if (!c) return;
    try {
      const co = await c.methods.afficheXY().call(); setCoords(co);
      const d = await c.methods.afficheLoLa().call(); setDim(d);
      const t = await c.methods.afficheInfos().call(); setTypeInfo(t);
    } catch (e) {}
  }

  async function move() {
    const c = getContrat(contracts, "Rectangle");
    if (!c || !fautCompte(account, notify)) return;
    try {
      const r = await c.methods.deplacerForme(dx, dy).send({ from: account });
      setTxInfo(r);
      load();
      notify("Rectangle déplacé avec succès", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  async function calc() {
    const c = getContrat(contracts, "Rectangle");
    if (!c) return;
    try {
      const s = await c.methods.surface().call();
      setSurface(s);
      notify("Surface calculée", "success");
    } catch (e) { notify(messageErreur(e), "error"); }
  }

  useEffect(() => { if (contracts) load(); }, [contracts]);

  return (
    <div className="space-y-12 animate-fade-up">
      <div className="border-l-4 border-brand-500 pl-8 py-2">
         <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.5em]">Accès Module: 07</p>
         <h2 className="text-4xl font-black tracking-tighter dark:text-white uppercase lg:text-5xl">Moteur de Mapping Spatial</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="hud-card p-8 space-y-10 relative">
            <div className="scan-line" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest text-center">Vecteurs de Translation</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Delta-X</label>
                <input type="number" value={dx} onChange={(e) => setDx(e.target.value)} className="w-full h-14 px-4 rounded-xl bg-slate-100 dark:bg-noir-950 border-2 border-slate-200 dark:border-white/5 font-mono font-bold dark:text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Delta-Y</label>
                <input type="number" value={dy} onChange={(e) => setDy(e.target.value)} className="w-full h-14 px-4 rounded-xl bg-slate-100 dark:bg-noir-950 border-2 border-slate-200 dark:border-white/5 font-mono font-bold dark:text-white" />
              </div>
            </div>

            <button onClick={move} className="btn-cyber w-full h-16 uppercase">Lancer le Déplacement</button>

            <div className="pt-6 border-t border-slate-100 dark:border-white/5 grid grid-cols-1 gap-3">
               <button onClick={calc} className="btn-cyber-outline w-full h-12 uppercase tracking-[0.2em]">Calculer Métriques de Volume</button>
            </div>
          </div>

          <div className="hud-card p-6 bg-brand-500/5">
             <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black text-slate-400 uppercase">Métadonnées Classe</span>
                <span className="data-badge uppercase">Chiffré</span>
             </div>
             <p className="text-xl font-black text-brand-600 dark:text-brand-400 tracking-tighter uppercase">{typeInfo || "Analyse..."}</p>
          </div>
        </div>

        <div className="lg:col-span-8">
           <div className="hud-card bg-slate-900 border-none min-h-[500px] flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                 <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]" />
              </div>
              
              <div className="p-8 flex justify-between items-start relative z-10">
                 <div className="flex gap-10">
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-slate-500 uppercase">Coords Locales</span>
                       <span className="text-2xl font-black text-white font-mono tracking-tighter leading-none">{coords ? `X:${coords[0]} Y:${coords[1]}` : "---"}</span>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-slate-500 uppercase">Dimensions</span>
                       <span className="text-2xl font-black text-white font-mono tracking-tighter leading-none">{dim ? `${dim[0]}x${dim[1]}` : "---"}</span>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.3em]">Surface Calculée</span>
                    <p className="text-4xl font-black text-brand-400 tracking-tighter">{surface || "00.0"}<small className="text-sm ml-1 opacity-40 uppercase">m²</small></p>
                 </div>
              </div>

              <div className="flex-1 flex items-center justify-center relative perspective-[1000px]">
                 <div className="absolute text-[8px] font-bold text-slate-700 uppercase top-1/2 left-8 -translate-y-1/2 -rotate-90 origin-center tracking-[1em] opacity-30">GRILLE DE VISUALISATION SPATIALE [V.04]</div>
                 
                 <div className="relative transition-all duration-1000 ease-in-out transform-gpu"
                      style={{
                        width: dim ? Math.min(Number(dim[0])*20, 400) : 100,
                        height: dim ? Math.min(Number(dim[1])*20, 300) : 60,
                        transform: coords ? `translate(${Number(coords[0])*2}px, ${Number(coords[1])*2}px) rotateX(20deg) rotateY(-20deg)` : 'rotateX(20deg) rotateY(-20deg)'
                      }}
                 >
                    <div className="absolute inset-0 border-2 border-brand-500 bg-brand-500/10 shadow-cyber transition-all">
                       <div className="absolute -top-1 -left-1 w-2 h-2 bg-brand-400" />
                       <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-brand-400" />
                       <div className="absolute top-2 left-2 text-[8px] font-black text-brand-500 opacity-40 uppercase">Buffer Alpha</div>
                    </div>
                    <div className="absolute -bottom-8 left-4 right-4 h-1 bg-brand-500/20 blur-lg rounded-full" />
                 </div>
              </div>

              <div className="p-6 bg-white/5 border-t border-white/5 flex items-center justify-between">
                 <div className="flex gap-2">
                    <span className="w-12 h-1 bg-brand-500" />
                    <span className="w-4 h-1 bg-slate-700" />
                    <span className="w-1 h-1 bg-slate-700" />
                 </div>
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest uppercase">Généré via Trace EVM</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Exercice7;
