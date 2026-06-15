import React, { useEffect, useState } from "react";

function BlockchainInfo({ web3, accounts, network }) {
  const [bloc, setBloc] = useState(null);

  useEffect(() => {
    if (!web3) return;
    async function charger() {
      try {
        const num = await web3.eth.getBlockNumber();
        setBloc(num);
      } catch { setBloc(null); }
    }
    charger();
    const t = setInterval(charger, 15000);
    return () => clearInterval(t);
  }, [web3]);

  return (
    <div className="hud-card p-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none underline decoration-brand-500/20 underline-offset-4">Intelligence Réseau</p>
            <h3 className="text-xl font-black dark:text-white uppercase transition-colors">Statut Blockchain</h3>
         </div>
         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${network ? "bg-emerald-500 text-white shadow-cyber-green" : "bg-slate-200 dark:bg-white/5 text-slate-400"} transition-all duration-500 shadow-lg`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
         </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div className="bg-slate-50 dark:bg-black/20 p-4 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">
            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">ID Réseau</span>
            <span className="text-xl font-black text-brand-600 dark:text-brand-400 font-mono tracking-tighter">{network || "---"}</span>
         </div>
         <div className="bg-slate-50 dark:bg-black/20 p-4 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">
            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Haut. Bloc</span>
            <span className="text-xl font-black text-brand-600 dark:text-brand-400 font-mono tracking-tighter">{bloc ?? "SYNC..."}</span>
         </div>
      </div>

      <div className="mt-2 space-y-2">
         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Adresse Active</span>
         <div className="p-4 rounded-2xl border border-brand-500/20 bg-brand-500/5 backdrop-blur-sm group hover:bg-brand-500/10 transition-all cursor-crosshair">
            <p className="text-xs font-bold font-mono text-brand-700 dark:text-brand-300 truncate" title={accounts?.[0]}>
               {accounts?.length ? accounts[0] : "Signature MetaMask Requise"}
            </p>
         </div>
      </div>
    </div>
  );
}

export default BlockchainInfo;
