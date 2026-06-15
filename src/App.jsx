import React, { useEffect, useState, useRef } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import Web3 from "web3";

import Home from "./pages/Home";
import Exercice1 from "./pages/Exercice1";
import Exercice2 from "./pages/Exercice2";
import GestionChaines from "./pages/GestionChaines";
import Exercice4 from "./pages/Exercice4";
import Exercice5 from "./pages/Exercice5";
import Exercice6 from "./pages/Exercice6";
import Exercice7 from "./pages/Exercice7";
import Exercice8 from "./pages/Exercice8";

import BlockchainInfo from "./components/BlockchainInfo";
import TransactionInfo from "./components/TransactionInfo";
import { messageErreur } from "./utils/web3Errors";

const LIENS = [
  { p: "/", l: "CENTRE DE CONTRÔLE", s: "Accueil Système" },
  { p: "/exercice-1", l: "MOTEUR ARITHMÉTIQUE", s: "Opérations de Base" },
  { p: "/exercice-2", l: "CONVERTISSEUR UNITÉS", s: "Métriques Ether" },
  { p: "/gestion-chaines", l: "ANALYSEUR DE TEXTE", s: "Flux de Données" },
  { p: "/exercice-4", l: "VALIDATEUR DE SIGNE", s: "Vérification Int" },
  { p: "/exercice-5", l: "ANALYSEUR DE PARITÉ", s: "Mathématiques Binaires" },
  { p: "/exercice-6", l: "STOCKAGE VECTORIEL", s: "Mémoire Tableau" },
  { p: "/exercice-7", l: "RECTANGLE SPATIAL", s: "Mapping d'Objet" },
  { p: "/exercice-8", l: "FLUX DE SÉQUESTRE", s: "Transit de Fonds" },
];

function App() {
  const [web3, setWeb3] = useState(null);
  const [comptes, setComptes] = useState([]);
  const [contrats, setContrats] = useState(null);
  const [txInfo, setTxInfo] = useState(null);
  const [reseau, setReseau] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [scroll, setScroll] = useState(0);
  const [toasts, setToasts] = useState([]);

  function notify(message, type = "info") {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const winScroll = doc.scrollTop || document.body.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      setScroll((winScroll / height) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  async function charger(inst, netId) {
    const names = ["Exercice1_Operations", "Exercice2_Convertisseur", "GestionChaines", "Exercice4_Positive", "Exercice5_Parite", "Exercice6_ListeNombres", "Rectangle", "Payment"];
    const charges = {};
    for (const n of names) {
      try {
        const res = await fetch(`/contracts/${n}.json`);
        const art = await res.json();
        const a = art.networks[netId]?.address || art.networks["5777"]?.address || art.networks["1337"]?.address;
        if (a) charges[n] = new inst.eth.Contract(art.abi, a);
      } catch (e) {}
    }
    setContrats(charges);
  }

  async function connecter() {
    console.log("Tentative de connexion MetaMask...");
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        console.log("Comptes récupérés:", accounts);
        setComptes(accounts);
        notify("Lien blockchain établi", "success");
      } catch (e) {
        console.error("Erreur de connexion:", e);
        notify("Échec de la connexion", "error");
      }
    } else {
      console.warn("MetaMask non détecté");
      notify("Veuillez installer MetaMask", "info");
    }
  }

  useEffect(() => {
    async function init() {
      try {
        const inst = window.ethereum ? new Web3(window.ethereum) : new Web3("http://127.0.0.1:7545");
        const nId = Number(await inst.eth.net.getId());
        setWeb3(inst);
        setReseau(nId);
        
        if (window.ethereum) {
          const accs = await inst.eth.getAccounts();
          setComptes(accs);
          
          window.ethereum.on('accountsChanged', (accs) => {
            setComptes(accs);
          });
          
          window.ethereum.on('chainChanged', () => {
            window.location.reload();
          });
        }
        
        charger(inst, nId);
      } catch (e) {}
    }
    init();
  }, []);

  return (
    <BrowserRouter>
      <div className="scroll-indicator" style={{ width: `${scroll}%` }} />
      <div className="space-grid" />
      <div className="nebula-glow top-0 -left-1/4" />
      <div className="nebula-glow bottom-0 -right-1/4 opacity-10" style={{ animationDelay: '3s' }} />

      <div className="min-h-screen flex flex-col lg:flex-row p-4 lg:p-8 gap-8 transition-colors duration-500 dark:bg-noir-950">
        
        <aside className="w-full lg:w-80 flex flex-col gap-8 shrink-0">
          <div className="hud-card p-8 flex flex-col items-center text-center relative">
            <div className="scan-line" />
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white text-4xl font-black shadow-cyber rotate-12 transition-transform hover:rotate-0 mb-6">P</div>
            <h1 className="text-2xl font-black tracking-tighter dark:text-white">PFM</h1>
            <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.3em] mt-1">Blockchain</p>
            
            <div className="mt-8 flex gap-2 theme-toggle-container">
               <button onClick={() => setTheme("light")} className={`theme-toggle-btn ${theme === "light" ? "active" : ""}`}>
                 <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/></svg>
               </button>
               <button onClick={() => setTheme("dark")} className={`theme-toggle-btn ${theme === "dark" ? "active" : ""}`}>
                 <svg className="w-4 h-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>
               </button>
            </div>
          </div>

          <div className="hud-card flex-1 p-6 space-y-4">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-4">Sous-Modules</h3>
            <nav className="flex flex-col gap-2">
              {LIENS.map(l => (
                <NavLink key={l.p} to={l.p} end={l.p === "/"}
                  className={({ isActive }) => `group relative flex flex-col px-6 py-4 rounded-2xl transition-all duration-300 ${isActive ? "bg-brand-600 shadow-cyber" : "hover:bg-slate-100 dark:hover:bg-white/5"}`}>
                  {({ isActive }) => (
                    <>
                      <span className={`text-xs font-black tracking-tight ${isActive ? "text-white" : "text-slate-900 dark:text-slate-400"}`}>{l.l}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? "text-brand-200" : "text-slate-400 group-hover:text-brand-500"}`}>{l.s}</span>
                      {isActive && <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

        <div className="flex-1 flex flex-col gap-8 min-w-0">
          <header className="hud-card p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative">
            <div className="scan-line" style={{ animationDelay: '1.5s' }} />
            <div className="flex flex-col items-center md:items-start">
               <h2 className="text-sm font-black text-brand-500 uppercase tracking-[0.4em] mb-2 leading-none">Statut Système</h2>
               <div className="flex items-center gap-4">
                  <div className="flex flex-col">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Lien Chaîne</span>
                     <span className="text-sm font-black dark:text-white uppercase">{reseau ? "En ligne: " + reseau : "Recherche RPC..."}</span>
                  </div>
                  <div className="w-px h-8 bg-slate-200 dark:bg-white/10" />
                  <div className="flex flex-col">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Signature Auth</span>
                     <span className="text-sm font-black dark:text-white uppercase">{comptes.length ? "Signé" : "Mode Invité"}</span>
                  </div>
               </div>
            </div>

            <div className="flex items-center gap-4">
               <button onClick={connecter} className="btn-cyber min-w-[200px] flex items-center justify-center gap-2">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                 {comptes.length ? "Vérifié & Sécurisé" : "Connecter MetaMask"}
               </button>
            </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-4">
            <BlockchainInfo web3={web3} accounts={comptes} network={reseau} />
            <TransactionInfo txInfo={txInfo} contractStatus={contrats ? Object.keys(contrats).length + "/8" : "0/8"} />
          </div>

          <div className="flex-1 animate-fade-up">
            <Routes>
              <Route path="/" element={<Home accounts={comptes} connecter={connecter} />} />
              <Route path="/exercice-1" element={<Exercice1 contracts={contrats} notify={notify} />} />
              <Route path="/exercice-2" element={<Exercice2 contracts={contrats} notify={notify} />} />
              <Route path="/gestion-chaines" element={<GestionChaines contracts={contrats} account={comptes[0]} setTxInfo={setTxInfo} notify={notify} />} />
              <Route path="/exercice-4" element={<Exercice4 contracts={contrats} notify={notify} />} />
              <Route path="/exercice-5" element={<Exercice5 contracts={contrats} notify={notify} />} />
              <Route path="/exercice-6" element={<Exercice6 contracts={contrats} account={comptes[0]} setTxInfo={setTxInfo} notify={notify} />} />
              <Route path="/exercice-7" element={<Exercice7 contracts={contrats} account={comptes[0]} setTxInfo={setTxInfo} notify={notify} />} />
              <Route path="/exercice-8" element={<Exercice8 web3={web3} contracts={contrats} account={comptes[0]} setTxInfo={setTxInfo} notify={notify} />} />
            </Routes>
          </div>
        </div>
        {/* Extraordinary Toast Notifications */}
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 w-full max-w-sm">
          {toasts.map(t => (
            <div key={t.id} className={`p-6 rounded-[2rem] hud-card backdrop-blur-3xl shadow-2xl animate-soft-pop border-l-4 ${t.type === "success" ? "border-l-emerald-500 bg-emerald-500/10" : t.type === "error" ? "border-l-rose-500 bg-rose-500/10" : "border-l-brand-500 bg-brand-500/10"}`}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black ${t.type === "success" ? "bg-emerald-500 text-white" : t.type === "error" ? "bg-rose-500 text-white" : "bg-brand-500 text-white"}`}>
                   {t.type === "success" ? "✓" : t.type === "error" ? "!" : "i"}
                </div>
                <div className="flex-1">
                   <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">System Message</p>
                   <p className="text-sm font-black dark:text-white tracking-tight leading-snug">{t.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
