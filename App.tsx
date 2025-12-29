
import React, { useEffect } from 'react';
import Calculator from './components/Calculator';

const App: React.FC = () => {
  // 處理平滑滾動偏移（導覽列高度）
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // nav height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 scroll-smooth">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg font-bold text-sm">鋼</div>
            <span className="font-bold text-lg tracking-tight hidden sm:block text-slate-800">台灣鋼材查詢助手</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-6 text-sm font-semibold text-slate-600">
            <button onClick={() => scrollToSection('query')} className="hover:text-blue-600 transition-colors px-2 py-1">規格查詢</button>
            <button onClick={() => scrollToSection('standards')} className="hover:text-blue-600 transition-colors px-2 py-1">CNS標準</button>
            <button onClick={() => scrollToSection('footer')} className="hover:text-blue-600 transition-colors px-2 py-1">聲明</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              2025 更新：全面支援 #3-#12 鋼筋及鋼軌規格
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
              專業級台灣鋼材<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">數據查詢系統</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-xl">
              專為建築師、土木工程師及鋼構業者設計。整合 CNS 2480、560 等國家標準，提供最精確的單位重查詢與智慧建議。
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('query')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-xl shadow-blue-900/20"
              >
                立即開始查詢
              </button>
              <button 
                onClick={() => scrollToSection('standards')}
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all border border-slate-700"
              >
                瀏覽 CNS 標準
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 -mt-12 relative z-20">
        {/* Query Tool Section */}
        <section id="query" className="max-w-4xl mx-auto mb-20 scroll-mt-24">
          <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            <div className="bg-slate-50 border-b border-slate-100 px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <span className="text-[11px] font-bold text-slate-400 tracking-widest uppercase">STEEL_WEIGHT_CALCULATOR_V2.0</span>
            </div>
            <div className="p-2 sm:p-8">
              <Calculator />
            </div>
          </div>
        </section>

        {/* Info Grid Section */}
        <section id="standards" className="py-20 border-t border-slate-200">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">支援規格說明</h2>
            <p className="text-slate-500">依照台灣常用的 CNS 國家標準建立的完整鋼材資料庫</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">結構型鋼</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                涵蓋 H型鋼、I型鋼、槽鋼、C型鋼及輕量型鋼。符合 CNS 2480 規定，適用於鋼構廠房與一般民宅建設。
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">鋼筋與管材</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                完整收錄 #3 至 #12 之竹節鋼筋規格。另包含各種尺寸之方管、圓管及扁管，精準對應 CNS 560 標準。
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">特殊鋼材</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                提供鋼軌 (Rail) 與 鋼版樁 (Sheet Pile) 查詢，適用於鐵道工程及深開挖擋土設施。
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer id="footer" className="bg-slate-900 text-slate-300 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 text-white p-1.5 rounded-lg font-bold text-sm">鋼</div>
                <span className="font-bold text-white text-xl tracking-tight">台灣鋼材查詢助手</span>
              </div>
              <p className="text-slate-500 max-w-sm">
                致力於提供最方便、精確的工程鋼材數據，協助業界人士提升工作效率與資料準確度。
              </p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                免責聲明
              </h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                本系統提供之鋼材單位重量僅供初步估算參考，實際數據應依中華民國國家標準 (CNS) 最新修訂版本及鋼鐵廠出廠之磅單證明為準。開發團隊不對因使用本系統數據所產生之工程誤差負責。
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
            <p>© 2025 台灣鋼材查詢助手 - 工程專業版本</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-500">隱私條款</a>
              <a href="#" className="hover:text-blue-500">技術支援</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
