import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = ({onTryOn}: {onTryOn: () => void}) => (
  <section className="w-full h-[70vh] bg-zinc-50 relative flex items-center justify-center border-b">
    <div className="relative z-20 text-center text-zinc-900 p-8">
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-xs uppercase tracking-[0.4em] mb-6">MODAUI_核心智能</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl md:text-8xl font-serif font-medium tracking-tighter mb-12">
        全球时尚洞察
      </motion.h1>
      <motion.button 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.4 }}
        onClick={onTryOn}
        className="px-8 py-4 border border-black text-black uppercase tracking-[0.2em] text-xs hover:bg-black hover:text-white transition-all rounded-full"
      >
        启用 3D 试衣引擎
      </motion.button>
    </div>
  </section>
);

const PhotoGrid = () => (
    <section className="py-24 px-6 md:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-serif font-medium mb-16 tracking-tighter">情报图库</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-zinc-100 rounded-2xl flex items-center justify-center text-zinc-400 font-sans text-xs uppercase tracking-widest border border-zinc-200">
                    Neural_DNAs_{i+1}
                </div>
            ))}
        </div>
      </div>
    </section>
);

const NeuralControlSection = () => (
  <section className="py-20 px-6 bg-zinc-50 border-t border-b">
    <div className="max-w-4xl mx-auto bg-white border border-zinc-200 rounded-3xl p-12 flex flex-col items-center shadow-inner">
       <div className="w-16 h-16 bg-zinc-100 rounded-3xl flex items-center justify-center mb-8 border border-zinc-200">
         <Sparkles className="text-orange-500" size={32} />
       </div>
       <h3 className="text-3xl font-serif tracking-tighter mb-4">Neural Consultant</h3>
       <p className="text-zinc-500 font-sans text-sm mb-10 max-w-md text-center">状态: 已同步。核心神经网络库已就绪，可用于参数优化和创意生成。</p>
       <button className="px-8 py-4 rounded-full bg-black text-white uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 transition-all">
         查询模型控制库
       </button>
    </div>
  </section>
);

export const HomePage: React.FC<{onTryOn: () => void}> = ({onTryOn}) => {
  return (
    <div className="min-h-screen bg-white">
      <Hero onTryOn={onTryOn} />
      <PhotoGrid />
      <NeuralControlSection />
    </div>
  );
};
