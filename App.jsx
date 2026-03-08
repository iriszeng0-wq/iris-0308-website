import React, { useState, useEffect } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  Target, 
  Zap, 
  ChevronRight, 
  Mail, 
  Phone, 
  MessageSquare, 
  Terminal,
  CheckCircle2,
  QrCode,
  ArrowRight
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "AI 营销策划咨询",
      desc: "精准诊断业务场景，提供定制化 AI 营销打法思路及落地方案，让策略更具实战力。",
      icon: <Target className="w-8 h-8 text-cyan-400" />,
      tags: ["业务诊断", "路径规划"]
    },
    {
      title: "AI 营销内容代创",
      desc: "运用前沿 AI 模型，产出高品质商业洞察文案、品牌故事与新媒体爆款脚本。",
      icon: <Sparkles className="w-8 h-8 text-purple-400" />,
      tags: ["深度文案", "脚本矩阵"]
    },
    {
      title: "企业 AI 赋能落地",
      desc: "定制专属智能体（Agent）与自动化工作流，无缝嵌入并升级企业原有业务生态。",
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      tags: ["Agent 定制", "提效赋能"]
    }
  ];

  const methodology = [
    { step: "喂养 Feeding", detail: "投喂品牌基因、行业深度数据与消费者 Sense。" },
    { step: "提示 Prompting", detail: "基于 4A 策划逻辑，构建高精度的指令工程系统。" },
    { step: "框架 Framework", detail: "套用成熟商业文案框架，确保内容逻辑严丝合缝。" },
    { step: "微调 Refining", detail: "人机协同，注入人类创意灵魂，完成最后 1% 的质变。" }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30">
      
      {/* 导航栏 */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <span className="text-white text-xs font-black italic underline decoration-2">I</span>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">曾子音 Iris</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-cyan-400 transition-colors">核心业务</a>
            <a href="#method" className="hover:text-cyan-400 transition-colors">方法论</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">联系合作</a>
          </div>
          <button className="bg-white text-black px-6 py-2 rounded-full text-xs font-bold hover:bg-cyan-400 transition-all">
            开始对话
          </button>
        </div>
      </nav>

      {/* 首屏：英雄版块 */}
      <section className="relative pt-40 pb-20 overflow-hidden text-left">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 text-left">
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full text-left" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full text-left" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold tracking-widest text-left">
              <BrainCircuit size={14} className="animate-pulse" />
              <span>AI 营销创作专家</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter text-left">
              每一门生意 <br />
              值得用 <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-left">AI 去放大</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-lg leading-relaxed font-light text-left">
              7年国际 4A 创意策划积淀 · 广州 AI 独角兽 UBAI 合伙人 <br />
              专注将顶尖创意与 AI 自动化工作流深度缝合。
            </p>
            <div className="flex justify-center md:justify-start gap-4 text-left">
              <a href="#contact" className="px-8 py-4 bg-white text-black rounded-2xl font-black flex items-center gap-3 hover:bg-cyan-400 transition-all group text-left">
                即刻开启 AI 转型 <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="relative group text-left">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 text-left"></div>
            <div className="relative bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden text-left">
               <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-4 text-left">
                 <div className="w-3 h-3 rounded-full bg-red-500/40 text-left" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500/40 text-left" />
                 <div className="w-3 h-3 rounded-full bg-green-500/40 text-left" />
                 <span className="ml-4 text-[10px] text-gray-600 font-mono tracking-widest text-left">IRIS_ENGINE_v4.0</span>
               </div>
               <div className="space-y-6 font-mono text-sm text-left">
                 <div className="text-cyan-400 flex items-center gap-3 text-left">
                    <Terminal size={14}/> 
                    <span>Deploying Strategy: Brand_Growth_AI</span>
                 </div>
                 <div className="text-gray-500 leading-relaxed pl-6 border-l border-white/5 space-y-2 text-left">
                   <p className="text-xs italic text-left"># 1. Feeding Industry Data... [OK]</p>
                   <p className="text-xs italic text-left"># 2. Applying 4A Logic... [OK]</p>
                   <p className="text-xs italic text-white/80 animate-pulse underline decoration-cyan-500 underline-offset-4 text-left"># 3. Generating High-Precision Copy...</p>
                 </div>
                 <div className="flex gap-3 items-center bg-cyan-500/5 p-4 rounded-xl border border-cyan-500/10 text-cyan-300 text-left">
                    <CheckCircle2 size={16} className="text-green-500 text-left" />
                    <span className="text-xs font-bold uppercase tracking-tight text-left">AI SOP 已注入：价值已成倍放大</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 业务矩阵 */}
      <section id="services" className="py-32 bg-white/[0.01] text-left">
        <div className="max-w-7xl mx-auto px-6 text-center text-left">
          <div className="mb-20 space-y-4 text-left">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-left">核心业务矩阵</h2>
            <p className="text-gray-500 font-medium text-left">从诊断到代创，全方位赋能品牌 AI 进化</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {services.map((s, i) => (
              <div key={i} className="group p-10 rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 hover:border-cyan-500/30 transition-all hover:-translate-y-2 text-left">
                <div className="mb-8 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors shadow-xl text-left">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight text-left">{s.title}</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed text-left">{s.desc}</p>
                <div className="flex flex-wrap gap-2 text-left">
                  {s.tags.map((tag, ti) => (
                    <span key={ti} className="text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/5 text-left">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 方法论 */}
      <section id="method" className="py-32 px-6 text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center text-left">
          <div className="md:w-1/2 text-left">
            <h2 className="text-5xl font-black mb-8 leading-tight tracking-tighter text-white text-left">
              独家 AI 商业文案 <br/>
              <span className="text-cyan-400 italic underline underline-offset-[12px] decoration-cyan-500/30 text-left">SOP 模型</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10 text-lg font-light text-left">
              不仅是工具的使用，更是将 7 年 4A 策划的底层逻辑，转化为 AI 可执行的数字指令，实现营销内容的“高精度成型”。
            </p>
            <div className="p-6 rounded-2xl bg-cyan-500/5 border-l-4 border-cyan-500 text-cyan-300 font-bold italic shadow-lg text-left">
              "让 AI 成为你的手，让 4A 逻辑成为你的脑。"
            </div>
          </div>
          <div className="md:w-1/2 grid gap-4 w-full text-left">
            {methodology.map((m, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 flex items-center gap-8 group hover:bg-white/[0.04] transition-all text-left">
                <div className="text-5xl font-black text-white/5 italic group-hover:text-cyan-500/20 transition-colors shrink-0 text-left">0{i+1}</div>
                <div className="text-left text-left">
                  <h4 className="font-black text-xl text-cyan-400 mb-1 text-left">{m.step}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed text-left">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section id="contact" className="py-32 px-6 text-left">
        <div className="max-w-5xl mx-auto bg-gradient-to-b from-[#0a0a0a] to-black p-12 md:p-20 rounded-[4rem] border border-white/5 grid md:grid-cols-2 gap-16 items-center shadow-2xl relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full -z-10 animate-pulse text-left"></div>
          <div className="space-y-10 text-left relative z-10 text-left">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-left">探索未来营销</h2>
            <p className="text-gray-400 text-lg font-light italic opacity-80 border-l-2 border-cyan-500 pl-4 text-left">
              "每一门生意，都值得用 AI 去放大。"
            </p>
            <div className="space-y-6 text-left">
              <div className="flex items-center gap-6 group cursor-pointer text-left">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-all text-left shadow-lg">
                  <Mail className="w-6 h-6 text-cyan-400 group-hover:text-white text-left" />
                </div>
                <div className="text-left">
                   <p className="text-[10px] uppercase font-bold text-gray-600 tracking-[0.2em] mb-1 text-left">Email</p>
                   <p className="text-xl font-bold group-hover:text-cyan-400 transition-colors text-left">Iriszeng0@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer text-left">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-all text-left shadow-lg">
                  <MessageSquare className="w-6 h-6 text-cyan-400 group-hover:text-white text-left" />
                </div>
                <div className="text-left text-left">
                   <p className="text-[10px] uppercase font-bold text-gray-600 tracking-[0.2em] mb-1 text-left">WeChat ID</p>
                   <p className="text-xl font-bold group-hover:text-cyan-400 transition-colors text-left text-left">ziyina521</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 text-left">
             <div className="bg-white/5 p-6 rounded-[3rem] border border-white/10 backdrop-blur-xl group hover:border-cyan-500/50 transition-all shadow-2xl relative text-left">
                <img 
                  src="微信二维码.jpg" 
                  alt="WeChat QR" 
                  className="w-56 h-56 object-contain rounded-2xl group-hover:scale-[1.02] transition-transform duration-700 relative z-20 text-left"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{display:'none'}} className="w-56 h-56 flex-col items-center justify-center text-center p-8 bg-black/40 rounded-2xl text-left">
                  <QrCode size={48} className="text-cyan-500/50 mb-4 animate-pulse text-left" />
                  <span className="text-xs text-gray-500 font-mono tracking-widest uppercase text-left">
                    Scan to Consult<br/>
                    <span className="text-cyan-400 mt-2 block font-bold text-left">ziyina521</span>
                  </span>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-cyan-600 text-white text-[10px] font-black uppercase rounded-full shadow-lg z-30 text-left">
                  Secure Link
                </div>
             </div>
             <p className="text-[10px] text-gray-700 font-mono tracking-[0.3em] uppercase text-left">Encrypted Connection Ready</p>
          </div>
        </div>
      </section>

      <footer className="py-20 text-center border-t border-white/5 bg-[#030303] text-left text-left text-left text-left">
        <div className="max-w-7xl mx-auto px-6 text-left">
          <div className="text-3xl font-black tracking-tighter mb-4 opacity-20 italic text-white text-left">IRIS ZENG</div>
          <p className="text-gray-700 text-[10px] tracking-[0.4em] uppercase mb-4 text-left">AI Marketing Solution Specialist</p>
          <div className="text-[9px] text-gray-800 font-mono text-left">© 2024 - 2026 ALL RIGHTS RESERVED.</div>
        </div>
      </footer>
    </div>
  );
};

export default App;