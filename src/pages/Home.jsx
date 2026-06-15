import React from "react";
import { Link } from "react-router-dom";

const MODULES = [
  { p: "/exercice-1", t: "MOTEUR ARITHMÉTIQUE", s: "MATH", c: "from-blue-600 to-cyan-500", i: "󱇬" },
  { p: "/exercice-2", t: "CONVERTISSEUR UNITÉS", s: "METR", c: "from-emerald-600 to-teal-500", i: "󰁯" },
  { p: "/gestion-chaines", t: "ANALYSEUR DE TEXTE", s: "STR", c: "from-brand-600 to-indigo-500", i: "󰖟" },
  { p: "/exercice-4", t: "VALIDATEUR DE SIGNE", s: "LOGIQUE", c: "from-orange-600 to-amber-500", i: "󱊪" },
  { p: "/exercice-5", t: "ANALYSEUR DE PARITÉ", s: "MATH", c: "from-purple-600 to-fuchsia-500", i: "󰇽" },
  { p: "/exercice-6", t: "STOCKAGE VECTORIEL", s: "DATA", c: "from-rose-600 to-pink-500", i: "󰓹" },
  { p: "/exercice-7", t: "RECTANGLE SPATIAL", s: "PHYSIQUE", c: "from-indigo-700 to-blue-600", i: "󰮔" },
  { p: "/exercice-8", t: "FLUX DE SÉQUESTRE", s: "FINANCE", c: "from-amber-600 to-yellow-500", i: "󰐎" },
];

function Home({ accounts, connecter }) {
  const isConnected = accounts && accounts.length > 0;

  const handleAction = (e) => {
    if (!isConnected) {
      e.preventDefault();
      connecter();
    }
  };

  return (
    <div className="space-y-12">
      {/* Central Hologram Core */}
      <section className="hud-card p-12 lg:p-20 overflow-visible relative group">
        <div className="scan-line" />
        
        {/* Animated Rings Decorative */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-brand-500/10 rounded-full animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-brand-500/5 rounded-full animate-orbit pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-10">
          <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded text-[10px] font-black text-brand-500 tracking-[0.5em] animate-pulse">
                CŒUR SYSTÈME ACTIF
             </div>
             <h2 className="text-5xl lg:text-7xl font-black tracking-tighter dark:text-white leading-[0.85]">
                INTERFACE <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-indigo-400 to-brand-300 uppercase">Blockchain.OS</span>
             </h2>
             <p className="text-slate-500 dark:text-slate-400 font-medium max-w-lg mx-auto text-lg leading-relaxed">
                Explorez les registres immuables via une architecture HUD (Heads-Up Display) de nouvelle génération.
             </p>
          </div>

          {!isConnected ? (
            <button onClick={connecter} className="btn-cyber flex items-center gap-3">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
               ACTIVER LE LIEN METAMASK
            </button>
          ) : (
            <div className="flex flex-wrap gap-4 justify-center">
               <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 min-w-[120px]">
                  <span className="text-[10px] font-black text-slate-400">UPTIME</span>
                  <span className="text-xl font-black text-brand-600 dark:text-brand-400 tracking-tighter">99.9%</span>
               </div>
               <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 min-w-[120px]">
                  <span className="text-[10px] font-black text-slate-400">DÉBIT</span>
                  <span className="text-xl font-black text-brand-600 dark:text-brand-400 tracking-tighter">&infin; TPS</span>
               </div>
               <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 min-w-[120px]">
                  <span className="text-[10px] font-black text-slate-400">LATENCE</span>
                  <span className="text-xl font-black text-brand-600 dark:text-brand-400 tracking-tighter">12ms</span>
               </div>
            </div>
          )}
        </div>
      </section>

      {/* Grid of Sub-Systems */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODULES.map((m, i) => (
          <Link key={m.p} to={m.p} onClick={handleAction} className="group aspect-video hud-card p-6 flex flex-col justify-between border-transparent hover:border-brand-500/20 active:scale-95">
             <div className="flex justify-between items-start">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${m.c} flex items-center justify-center text-white font-black text-xs shadow-lg`}>
                  {i + 1}
                </div>
                <span className="data-badge uppercase">{isConnected ? "ONLINE" : "OFFLINE"}</span>
             </div>
             <div>
                <h4 className="text-lg font-black tracking-tighter dark:text-white group-hover:text-brand-500 transition-colors uppercase leading-none">{m.t}</h4>
                <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                  <svg className="w-3 h-3 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                  <span className="text-[9px] font-black text-brand-500 tracking-widest uppercase">
                    {isConnected ? "Accéder au Système" : "Connecter MetaMask"}
                  </span>
                  <div className="h-px flex-1 bg-brand-500/30" />
                </div>
             </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
