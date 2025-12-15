import React, { useState, useEffect } from 'react';
import { 
  Menu, X, MapPin, Calendar, Users, DollarSign, 
  ChevronRight, Star, ArrowRight, Zap, Coffee,
  Gamepad2, Target, Award
} from 'lucide-react';
import { CAMP_INFO, SCHEDULE, SPEAKERS, PRICING } from './constants';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getItemStyles = (type?: string) => {
    switch(type) {
      case 'course':
        return 'bg-yellow-100 border-yellow-200 text-yellow-900';
      case 'activity':
        return 'bg-nchu-light border-nchu/20 text-nchu-dark';
      case 'meal':
        return 'bg-gray-50 border-gray-100 text-gray-500 text-sm py-2';
      default:
        return 'bg-white border-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-pattern text-gray-800 selection:bg-nchu selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="font-black text-2xl flex items-center gap-2 text-nchu-dark cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nchu-accent to-red-600 border-4 border-white shadow-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 -translate-y-1/2 z-10"></div>
                <div className="w-3 h-3 bg-white rounded-full border-2 border-gray-800 z-20 relative"></div>
            </div>
            <span>行銷大師球</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <button onClick={() => scrollToSection('schedule')} className="hover:text-nchu transition-colors">日程表</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-nchu transition-colors">活動介紹</button>
            <button onClick={() => scrollToSection('curriculum')} className="hover:text-nchu transition-colors">講師陣容</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-nchu transition-colors">報名資訊</button>
            <a 
              href={CAMP_INFO.ctaLink} 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-nchu hover:bg-nchu-dark text-white px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              立即報名 <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl md:hidden flex flex-col p-4 animate-fade-in">
            <button onClick={() => scrollToSection('schedule')} className="py-3 px-4 text-left hover:bg-gray-50 rounded-lg">日程表</button>
            <button onClick={() => scrollToSection('about')} className="py-3 px-4 text-left hover:bg-gray-50 rounded-lg">活動介紹</button>
            <button onClick={() => scrollToSection('curriculum')} className="py-3 px-4 text-left hover:bg-gray-50 rounded-lg">講師陣容</button>
            <button onClick={() => scrollToSection('pricing')} className="py-3 px-4 text-left hover:bg-gray-50 rounded-lg">報名資訊</button>
            <a 
              href={CAMP_INFO.ctaLink} 
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-nchu text-white py-3 rounded-xl text-center font-bold shadow-md"
            >
              立即報名
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-nchu/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 bg-yellow-300/30 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full text-nchu-dark font-bold mb-6 border border-nchu/30 shadow-sm animate-bounce">
            2026 國立中興大學行銷營
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-800 mb-6 leading-tight tracking-tight">
            行銷<span className="text-nchu">大師球</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-medium">
            {CAMP_INFO.subtitle}
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a 
              href={CAMP_INFO.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-nchu to-nchu-dark text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <Zap className="fill-current" /> 成為行銷大師
            </a>
            <button 
              onClick={() => scrollToSection('schedule')}
              className="w-full md:w-auto px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-bold text-lg hover:border-nchu hover:text-nchu transition-all"
            >
              查看日程
            </button>
          </div>
          
          <div className="mt-12 flex justify-center gap-8 text-sm md:text-base font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-nchu" /> {CAMP_INFO.date}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-nchu" /> {CAMP_INFO.location}
            </div>
          </div>
        </div>
      </header>

      {/* Schedule Section (Detailed Table) */}
      <section id="schedule" className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">四日修煉課表</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">從理論到實作，從校園到企業，完整建構你的行銷 4P 戰略思維。</p>
        </div>

        {/* Full Detailed Table View (Desktop & Tablet) */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mb-12">
           {SCHEDULE.map((day, idx) => (
             <div key={idx} className="flex flex-col">
               {/* Column Header */}
               <div className="bg-nchu rounded-t-2xl p-4 text-center text-white shadow-md z-10 relative">
                 <div className="font-black text-xl">{day.day}</div>
                 <div className="text-sm opacity-90">{day.title}</div>
               </div>
               
               {/* Column Body */}
               <div className="bg-white/50 backdrop-blur-sm rounded-b-2xl border-x border-b border-gray-200 p-2 flex-1 shadow-sm space-y-2">
                 {day.items.map((item, i) => (
                   <div 
                      key={i} 
                      className={`rounded-xl p-3 border transition-transform hover:scale-[1.02] ${getItemStyles(item.type)}`}
                   >
                      {item.time && (
                         <div className="text-xs font-bold opacity-60 mb-1">{item.time}</div>
                      )}
                      <div className="font-bold flex items-center gap-2">
                         {item.icon}
                         {item.activity}
                      </div>
                      {item.description && (
                        <div className="text-xs mt-1 opacity-80 pl-6 border-l-2 border-current/20">
                          {item.description}
                        </div>
                      )}
                   </div>
                 ))}
               </div>
             </div>
           ))}
        </div>

        {/* Mobile View (Card List) */}
        <div className="grid md:grid-cols-2 lg:hidden gap-6">
          {SCHEDULE.map((day, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-nchu p-4 text-center">
                <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">{day.day}</span>
                <h3 className="text-white text-xl font-bold">{day.title}</h3>
              </div>
              <div className="p-4 flex flex-col gap-3">
                {day.items.map((item, i) => (
                  <div key={i} className={`p-3 rounded-lg border flex gap-3 items-center ${getItemStyles(item.type)}`}>
                    <div className="text-current opacity-70">
                       {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">
                         {item.activity}
                      </h4>
                      {item.description && (
                        <p className="text-xs opacity-75 mt-0.5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8 gap-4 text-sm text-gray-500">
           <div className="flex items-center gap-2"><span className="w-3 h-3 bg-yellow-100 border border-yellow-200 rounded-full"></span> 專業課程</div>
           <div className="flex items-center gap-2"><span className="w-3 h-3 bg-nchu-light border border-nchu/20 rounded-full"></span> 實戰活動</div>
           <div className="flex items-center gap-2"><span className="w-3 h-3 bg-gray-50 border border-gray-200 rounded-full"></span> 休息用餐</div>
        </div>
      </section>

      {/* About / RPG Hook */}
      <section id="about" className="py-20 bg-white relative border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-nchu-light/50 rounded-3xl p-8 md:p-12 border border-nchu/20 relative overflow-hidden">
               {/* Decorative background icon */}
               <Gamepad2 className="absolute -right-10 -bottom-10 w-64 h-64 text-nchu/10 rotate-12" />
               
               <h2 className="text-3xl font-bold text-nchu-dark mb-6 flex items-center gap-3">
                 <Star className="fill-nchu-accent text-nchu-accent" />
                 RPG 沉浸式體驗：被封印的行銷六神
               </h2>
               <p className="text-lg text-gray-700 leading-relaxed mb-6">
                 這不只是一個營隊，而是一場融合<strong>寶可夢神話、行銷核心與日本祭典文化</strong>的冒險。
                 學員將化身「行銷時空旅人」，回到古代洗翠地區，透過六大章節挑戰找回被達克萊伊奪走的商業價值石板。
               </p>
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                   <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Target className="w-5 h-5 text-nchu" /> 實戰應用</h3>
                   <p className="text-sm text-gray-600">不只學理論，更透過「撈金魚」模擬 TA 鎖定，用有限資源創造最大價值。</p>
                 </div>
                 <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                   <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Users className="w-5 h-5 text-nchu" /> 團隊合作</h3>
                   <p className="text-sm text-gray-600">最後集齊的六大石板碎片，將成為帶回現實世界、長久受用的行銷哲學。</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Speakers */}
      <section id="curriculum" className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">大師陣容 & 獨家體驗</h2>
            <p className="text-gray-500">集結學術界教授與業界實戰校友，帶給你最紮實的行銷知識。</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SPEAKERS.map((speaker, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-2 transition-transform duration-300">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-nchu-light">
                  <img src={speaker.imagePlaceholder} alt={speaker.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-nchu font-bold mb-1">{speaker.role}</div>
                  <h3 className="text-xl font-black text-gray-800">{speaker.name} {speaker.title}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed text-justify">
                  {speaker.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {speaker.expertise.map((skill, sIdx) => (
                    <span key={sIdx} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Special Feature: Chun Shui Tang */}
          <div className="mt-16 bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
            <div className="md:w-1/2 relative min-h-[300px]">
              <img 
                src="https://image-cdn.learnin.tw/bnextmedia/image/album/2016-12/img-1481267885-28163.jpg?w=600&output=webp" 
                alt="春水堂參訪" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <div className="text-white">
                  <span className="bg-nchu-accent px-3 py-1 rounded text-xs font-bold mb-2 inline-block">企業參訪</span>
                  <h3 className="text-3xl font-bold">春水堂 (大墩店)</h3>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Coffee className="text-nchu" /> 實體場域的五感行銷
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-nchu-light text-nchu rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                  <span><strong>品牌資產：</strong>深入了解歷史精神，解析如何透過文化底蘊做出市場區別。</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-nchu-light text-nchu rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                  <span><strong>場域行銷：</strong>實地觀察動線規劃、燈光氛圍與陳列美學。</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-nchu-light text-nchu rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">3</div>
                  <span><strong>成熟接待機制：</strong>體驗完善的學術團體接待 SOP 與安全動線。</span>
                </li>
              </ul>
            </div>
          </div>
          
           {/* Final Project */}
           <div className="mt-12 bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-nchu/20 rounded-full blur-[100px]"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
               <div className="flex-1">
                 <h3 className="text-2xl md:text-3xl font-bold mb-4">Day 4 最終決戰：傳奇餐廳創業計畫</h3>
                 <p className="text-gray-300 mb-6">
                   競爭主題：擊敗 R 廚房！本競賽要求學員模擬真實商業環境，針對壟斷市場的競爭對手進行個案分析。整合四天所學（戰情分析、品牌靈魂、知覺陷阱、病毒傳播），撰寫一份完整的創業提案。
                 </p>
                 <div className="inline-flex items-center gap-2 text-nchu-light font-bold">
                   <Award /> 贏得最高榮譽
                 </div>
               </div>
               <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md border border-white/20 w-full md:w-auto min-w-[300px]">
                 <h4 className="font-bold mb-4 text-center border-b border-white/20 pb-2">提案報告架構</h4>
                 <ul className="space-y-2 text-sm text-gray-200">
                   <li>• 戰情分析 (STP, Persona)</li>
                   <li>• 品牌靈魂 (CIS, Logo)</li>
                   <li>• 知覺陷阱 (五感體驗)</li>
                   <li>• 病毒傳播 (廣告心理)</li>
                 </ul>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">立即報名</h2>
            <p className="text-gray-500">投資你的暑假，換取無可取代的行銷實戰力。</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-5xl mx-auto">
            {PRICING.map((tier, idx) => (
              <div 
                key={idx} 
                className={`relative flex-1 rounded-3xl p-8 border-2 ${tier.recommended ? 'border-nchu bg-white shadow-2xl scale-105 z-10' : 'border-gray-100 bg-gray-50 text-gray-600'}`}
              >
                {tier.recommended && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-nchu-accent text-white px-4 py-1 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                    最受歡迎 / 團報首選
                  </div>
                )}
                
                <h3 className="text-xl font-bold mb-4">{tier.title}</h3>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-black text-gray-800">NT$ {tier.price.toLocaleString()}</span>
                  {tier.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">NT$ {tier.originalPrice.toLocaleString()}</span>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${tier.recommended ? 'bg-nchu text-white' : 'bg-gray-200 text-gray-500'}`}>
                        <Users size={12} />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={CAMP_INFO.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-4 rounded-xl text-center font-bold transition-all ${
                    tier.recommended 
                      ? 'bg-nchu hover:bg-nchu-dark text-white shadow-lg hover:shadow-xl' 
                      : 'bg-white border-2 border-gray-200 hover:border-gray-400 text-gray-700'
                  }`}
                >
                  前往表單報名
                </a>
                
                {tier.recommended && (
                  <p className="text-xs text-center mt-4 text-nchu-dark font-medium">
                    * 團報只需填寫一份表單即可
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-black mb-2 flex items-center justify-center md:justify-start gap-2">
                 <div className="w-6 h-6 rounded-full bg-gradient-to-br from-nchu-accent to-red-600 border-2 border-white"></div>
                 中興行銷大師球
              </h2>
              <p className="text-gray-400 text-sm">國立中興大學行銷學系系學會主辦</p>
            </div>
            
            <div className="flex gap-6">
              <a href={CAMP_INFO.social.fb} target="_blank" rel="noopener noreferrer" className="hover:text-nchu transition-colors">Facebook 粉絲專頁</a>
              <a href={CAMP_INFO.social.ig} target="_blank" rel="noopener noreferrer" className="hover:text-nchu transition-colors">Instagram</a>
              <a href="mailto:nchu.marketing@gmail.com" className="hover:text-nchu transition-colors">聯絡我們</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-500">
            &copy; 2026 NCHU Marketing Camp. All rights reserved. Designed for demo purposes.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;