
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DrugIntelligence from './components/DrugIntelligence';
import VoiceStrategist from './components/VoiceStrategist';
import ResearchFeed from './components/ResearchFeed';
import ClinicalExplorer from './components/ClinicalExplorer';
import RegulatoryTracker from './components/RegulatoryTracker';
import { UserPersona } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'intel' | 'feed' | 'trials' | 'regulatory'>('dashboard');
  const [persona, setPersona] = useState<UserPersona>('Clinician');

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navigateTo = (view: 'dashboard' | 'intel' | 'feed' | 'trials' | 'regulatory') => {
    setActiveView(view);
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col selection:bg-blue-100 selection:text-blue-900">
      <header className="bg-white/90 backdrop-blur-2xl border-b border-slate-200 sticky top-0 z-50 px-8 py-5">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigateTo('dashboard')}>
            <div className="w-14 h-14 bg-slate-900 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl group-hover:bg-blue-600 transition-colors duration-500">
              <i className="fa-solid fa-microscope text-2xl text-blue-400 group-hover:text-white"></i>
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tighter leading-none uppercase">Mosaic<span className="text-blue-600">Rx</span></h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mt-1.5">Strategic Geriatric CDSS</p>
            </div>
          </div>

          <nav className="hidden xl:flex items-center bg-slate-200/40 p-1.5 rounded-[2rem] border border-slate-200/60">
            {[
              { id: 'dashboard', label: 'Silver Radar', icon: 'fa-chart-area' },
              { id: 'intel', label: 'Phenotype Core', icon: 'fa-id-card-clip' },
              { id: 'trials', label: 'Trials', icon: 'fa-vials' },
              { id: 'regulatory', label: 'Regulatory', icon: 'fa-gavel' },
              { id: 'feed', label: 'BioIntel', icon: 'fa-rss' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => navigateTo(item.id as any)}
                className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeView === item.id ? 'bg-white text-blue-600 shadow-2xl border border-slate-100 scale-105' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
              >
                <i className={`fa-solid ${item.icon}`}></i>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <div className="bg-slate-200/50 p-1 rounded-2xl flex gap-1 border border-white/40 shadow-sm backdrop-blur-md">
              {(['Clinician', 'PatientFamily'] as UserPersona[]).map(p => (
                <button 
                  key={p} 
                  onClick={() => setPersona(p)} 
                  className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all duration-300 ${persona === p ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {p === 'Clinician' ? 'Physician' : 'Family'}
                </button>
              ))}
            </div>
            <span className="text-[10px] font-black text-slate-400 flex items-center gap-3 uppercase bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              L5 Alpha
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-10 space-y-12">
        <div className="grid grid-cols-1 gap-6">
          <VoiceStrategist persona={persona} />
        </div>
        
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'intel' && <DrugIntelligence persona={persona} setPersona={setPersona} />}
          {activeView === 'trials' && <ClinicalExplorer />}
          {activeView === 'regulatory' && <RegulatoryTracker />}
          {activeView === 'feed' && <ResearchFeed />}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-24 px-10">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <i className="fa-solid fa-microscope text-slate-400"></i>
              </div>
              <span className="text-xl font-black uppercase tracking-tighter">Mosaic<span className="text-blue-500">Rx</span></span>
            </div>
            <p className="text-[11px] text-slate-400 font-bold uppercase leading-relaxed tracking-widest max-w-sm">
              Precision Decision Support for Complex Geriatric Prescribing.
            </p>
          </div>
          <div className="max-w-[1600px] mx-auto mt-8 flex justify-between items-center w-full text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
            Strategic Geriatric Intelligence © 2026
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
