import React from "react";

function hashCourt(hash) {
  if (!hash) return "---";
  return hash.slice(0, 10) + "..." + hash.slice(-8);
}

function TransactionInfo({ txInfo, contractStatus }) {
  const pret = contractStatus?.includes("/");

  return (
    <div className="hud-card p-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none underline decoration-brand-500/20 underline-offset-4">Registre Local</p>
            <h3 className="text-xl font-black dark:text-white uppercase transition-colors">Flux Transactionnel</h3>
         </div>
         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${pret ? "bg-brand-500 text-white shadow-cyber" : "bg-slate-200 dark:bg-white/5 text-slate-400"} transition-all duration-500 shadow-lg`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
         </div>
      </div>

      <div className="flex-1 bg-slate-900 dark:bg-black/40 p-6 rounded-3xl border border-slate-800 dark:border-white/5 shadow-inner group overflow-hidden relative">
         <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-[60px] group-hover:opacity-20 transition-opacity" />
         <span className="block text-[10px] font-black text-slate-500 uppercase mb-2 tracking-widest leading-none underline decoration-brand-500/20">Hash Dernière Transaction</span>
         <span className="text-sm font-mono font-bold text-slate-300 break-all leading-relaxed relative z-10">
            {txInfo ? hashCourt(txInfo.transactionHash) : "En attente de signature..."}
         </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div className="p-4 bg-slate-50 dark:bg-black/20 rounded-2xl border border-slate-100 dark:border-white/5">
            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Status</span>
            <span className={`text-xs font-black uppercase ${txInfo ? (txInfo.status ? "text-emerald-500" : "text-rose-500") : "text-slate-300 dark:text-slate-600"}`}>
               {txInfo ? (txInfo.status ? "Vérifié ✓" : "Échec ✗") : "En attente"}
            </span>
         </div>
         <div className="p-4 bg-slate-50 dark:bg-black/20 rounded-2xl border border-slate-100 dark:border-white/5">
            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Contrats</span>
            <span className="text-xs font-black text-brand-600 dark:text-brand-400 uppercase">{contractStatus || "0/8 Chargés"}</span>
         </div>
      </div>
    </div>
  );
}

export default TransactionInfo;
