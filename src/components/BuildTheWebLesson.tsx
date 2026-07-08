import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { 
  Monitor, Smartphone, Tablet, Code, Paintbrush, Zap, 
  Play, Box, Layout, Type, Image as ImageIcon, CheckCircle, 
  Sparkles, MousePointer2, ChevronRight, Wand2
} from 'lucide-react';

// --- Global Styles & Tailwind Configuration ---
// Assuming Tailwind is injected. We use arbitrary values for specific cinematic effects.
const glassClass = "bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]";
const neonTextClass = "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-bold";

// --- Audio Simulation (Visual Sound) ---
// Since actual audio can be blocked by browsers, we use intense visual feedback to simulate a "satisfying" feel.
const PopEffect = ({ x, y }) => (
  <motion.div
    initial={{ scale: 0, opacity: 1 }}
    animate={{ scale: 2, opacity: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="absolute w-12 h-12 rounded-full border-2 border-cyan-400 pointer-events-none z-50"
    style={{ left: x - 24, top: y - 24 }}
  />
);

// --- The Character: Byte ---
const Byte = ({ mood = 'neutral', message, position = 'bottom-right' }) => {
  const positionClasses = {
    'bottom-right': 'bottom-8 right-8',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center',
    'bottom-left': 'bottom-8 left-8 flex-row-reverse'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.8 }}
      transition={{ type: 'spring', bounce: 0.5 }}
      className={`absolute ${positionClasses[position]} z-50 flex items-center gap-4 max-w-md pointer-events-none opacity-50 scale-[0.7] transform-gpu origin-bottom transition-opacity duration-300 hover:opacity-100`}
    >
      {message && (
        <motion.div 
          initial={{ opacity: 0, x: position === 'bottom-left' ? -20 : 20, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className={`${glassClass} p-4 rounded-2xl rounded-br-none text-white text-lg font-medium shadow-2xl relative overflow-hidden`}
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative z-10">{message}</span>
        </motion.div>
      )}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-24 h-24 flex-shrink-0 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
      >
        {/* Byte's Body */}
        <div className="absolute inset-0 bg-slate-800 rounded-3xl border-4 border-cyan-400 overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
          {/* Eyes */}
          <div className="absolute top-1/3 left-0 w-full flex justify-center gap-3">
            <motion.div 
              animate={mood === 'sad' ? { height: 4, y: 4 } : mood === 'excited' ? { scaleY: [1, 1.5, 1], scaleX: [1, 0.8, 1] } : { scaleY: [1, 0.1, 1] }}
              transition={{ duration: mood === 'neutral' ? 4 : 0.5, repeat: Infinity, repeatDelay: mood === 'neutral' ? 3 : 0 }}
              className="w-4 h-6 bg-cyan-300 rounded-full shadow-[0_0_10px_#67e8f9]"
            />
            <motion.div 
              animate={mood === 'sad' ? { height: 4, y: 4 } : mood === 'excited' ? { scaleY: [1, 1.5, 1], scaleX: [1, 0.8, 1] } : { scaleY: [1, 0.1, 1] }}
              transition={{ duration: mood === 'neutral' ? 4 : 0.5, repeat: Infinity, repeatDelay: mood === 'neutral' ? 3 : 0 }}
              className="w-4 h-6 bg-cyan-300 rounded-full shadow-[0_0_10px_#67e8f9]"
            />
          </div>
          {/* Mouth */}
          <motion.div 
            animate={mood === 'sad' ? { borderRadius: '50% 50% 0 0', height: 4, width: 16 } : mood === 'excited' ? { height: 12, width: 20, borderRadius: '50%' } : { height: 4, width: 12, borderRadius: 4 }}
            className="absolute bottom-1/4 left-1/2 -translate-x-1/2 bg-cyan-400"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Scene 0: Introduction ---
const SceneIntro = ({ onNext }) => (
  <motion.div 
    key="intro"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
    transition={{ duration: 1 }}
    className="w-full h-full flex items-center justify-center relative overflow-hidden"
  >
    {/* Ambient Background */}
    <div className="absolute inset-0 bg-slate-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-indigo-900/30 rounded-full blur-[120px]" />
    </div>

    <div className="z-10 text-center flex flex-col items-center">
      <motion.h1 
        initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
        className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6"
      >
        Build <span className={neonTextClass}>The Web</span>
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}
        className="text-xl text-slate-300 mb-12 max-w-xl"
      >
        HTML, CSS, and JavaScript aren't just code. They are superpowers. 
        Ready to build a world?
      </motion.p>
      
      <motion.button
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2, type: 'spring' }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className={`${glassClass} px-8 py-4 rounded-full text-white font-bold text-xl flex items-center gap-3 cursor-pointer group`}
      >
        Start the Simulation
        <ChevronRight className="group-hover:translate-x-2 transition-transform" />
      </motion.button>
    </div>

    <Byte mood="sad" message="My website is completely invisible... Where did it go?" position="bottom-left" />
  </motion.div>
);

// --- Scene 1: HTML (Structure) ---
const SceneHTML = ({ onNext }) => {
  const [elements, setElements] = useState([]);
  const availableElements = [
    { id: 'nav', icon: Layout, label: 'Navigation', type: 'header' },
    { id: 'hero', icon: Type, label: 'Hero Section', type: 'section' },
    { id: 'cards', icon: Box, label: 'Content Grid', type: 'grid' },
    { id: 'footer', icon: Layout, label: 'Footer', type: 'footer' },
  ];

  const addElement = (el) => {
    if (!elements.find(e => e.id === el.id)) {
      setElements([...elements, el]);
    }
  };

  const isComplete = elements.length === availableElements.length;

  return (
    <motion.div 
      key="html"
      initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '-100%' }}
      transition={{ type: "spring", damping: 25, stiffness: 100 }}
      className="w-full h-full flex bg-slate-900 relative"
    >
      {/* Toolbox */}
      <div className={`w-80 h-full p-8 flex flex-col gap-6 z-20 ${glassClass} border-l-0 rounded-none bg-slate-900/80`}>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Level 1: <span className="text-orange-400">HTML</span></h2>
          <p className="text-slate-400 text-sm">HTML builds the skeleton. Drag or click blocks to construct the page structure.</p>
        </div>
        
        <div className="flex-1 flex flex-col gap-4">
          {availableElements.map((el) => {
            const isAdded = elements.find(e => e.id === el.id);
            return (
              <motion.button
                key={el.id}
                whileHover={!isAdded ? { scale: 1.05, x: 10 } : {}}
                whileTap={!isAdded ? { scale: 0.95 } : {}}
                onClick={() => addElement(el)}
                disabled={isAdded}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-colors
                  ${isAdded 
                    ? 'border-slate-700 bg-slate-800/50 opacity-50 cursor-not-allowed' 
                    : 'border-orange-500/30 bg-orange-500/10 hover:border-orange-500 hover:bg-orange-500/20 cursor-pointer text-orange-200'}`}
              >
                <el.icon size={24} className={isAdded ? "text-slate-500" : "text-orange-400"} />
                <span className="font-semibold">{el.label}</span>
                {isAdded && <CheckCircle size={18} className="ml-auto text-green-500" />}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {isComplete && (
            <motion.button
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className={`w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-[0_0_20px_rgba(249,115,22,0.4)] flex justify-center items-center gap-2`}
              onClick={onNext}
            >
              Next Layer: CSS <ChevronRight />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Construction Canvas */}
      <div className="flex-1 relative p-12 flex flex-col items-center justify-center overflow-hidden">
        {/* X-Ray Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        <div className="w-full max-w-4xl flex flex-col gap-4 relative z-10">
          <AnimatePresence>
            {elements.map((el, idx) => (
              <motion.div
                key={el.id}
                layoutId={`block-${el.id}`}
                initial={{ opacity: 0, y: -50, scale: 0.9, rotateX: 45 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                className="w-full relative group"
              >
                {/* Simulated HTML tags */}
                <div className="absolute -top-3 left-4 text-[10px] font-mono text-cyan-400 bg-slate-900 px-3 py-1 rounded-full border border-cyan-500/30 z-20 shadow-[0_0_15px_rgba(6,182,212,0.4)] backdrop-blur-md">&lt;{el.type}&gt;</div>
                
                <div className="w-full rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] overflow-hidden flex flex-col relative transition-all duration-300 hover:bg-white/[0.05] hover:border-white/20 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
                  
                  {el.id === 'nav' && (
                    <div className="h-20 px-8 flex items-center justify-between">
                       <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
                       <div className="flex gap-6">
                         <div className="w-16 h-2 rounded-full bg-white/20" />
                         <div className="w-16 h-2 rounded-full bg-white/20" />
                         <div className="w-16 h-2 rounded-full bg-white/20" />
                       </div>
                    </div>
                  )}
                  {el.id === 'hero' && (
                    <div className="h-64 p-8 flex flex-col items-center justify-center gap-6 relative overflow-hidden">
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
                       <div className="w-3/4 h-12 rounded-2xl bg-white/10" />
                       <div className="w-1/2 h-4 rounded-full bg-white/5" />
                       <div className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-xs font-bold text-white tracking-widest shadow-[0_0_30px_rgba(168,85,247,0.5)]">EXPLORE</div>
                    </div>
                  )}
                  {el.id === 'cards' && (
                    <div className="p-8 grid grid-cols-3 gap-6">
                       {[1,2,3].map(i => (
                         <div key={i} className="h-40 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center justify-center gap-4 p-6 relative overflow-hidden group-hover:bg-white/[0.06] transition-colors duration-500">
                           <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-[30px]" />
                           <div className="w-14 h-14 rounded-full bg-white/10" />
                           <div className="w-full h-3 rounded-full bg-white/20" />
                           <div className="w-2/3 h-2 rounded-full bg-white/10" />
                         </div>
                       ))}
                    </div>
                  )}
                  {el.id === 'footer' && (
                    <div className="h-20 border-t border-white/5 flex items-center justify-center">
                       <div className="w-1/3 h-2 rounded-full bg-white/10" />
                    </div>
                  )}
                </div>

                <div className="absolute -bottom-3 right-4 text-[10px] font-mono text-cyan-400 bg-slate-900 px-3 py-1 rounded-full border border-cyan-500/30 z-20 shadow-[0_0_15px_rgba(6,182,212,0.4)] backdrop-blur-md">&lt;/{el.type}&gt;</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Byte 
        mood={isComplete ? "excited" : "neutral"} 
        message={isComplete ? "Perfect! We have the rooms. But it looks like a warehouse..." : "HTML creates boxes. Let's stack them up!"} 
      />
    </motion.div>
  );
};

// --- Scene 2: CSS (Style) ---
const SceneCSS = ({ onNext }) => {
  const [theme, setTheme] = useState({
    color: 'slate', // slate, purple, cyan, rose
    radius: 'rounded-none', // rounded-none, rounded-xl, rounded-full
    glass: false,
  });

  const colors = {
    slate: 'from-slate-800 to-slate-900 border-slate-700 text-slate-200',
    purple: 'from-purple-600 to-indigo-900 border-purple-400 text-purple-100 shadow-[0_0_30px_rgba(168,85,247,0.3)]',
    cyan: 'from-cyan-500 to-blue-900 border-cyan-300 text-cyan-50 shadow-[0_0_30px_rgba(34,211,238,0.3)]',
    rose: 'from-rose-500 to-pink-900 border-rose-300 text-rose-50 shadow-[0_0_30px_rgba(244,63,94,0.3)]',
  };

  const isStyled = theme.color !== 'slate' || theme.radius !== 'rounded-none' || theme.glass;

  return (
    <motion.div 
      key="css"
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8 }}
      className="w-full h-full flex bg-slate-950 relative overflow-hidden"
    >
       {/* Magic Particles Background (Simulated) */}
      {isStyled && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
        </motion.div>
      )}

      {/* Control Panel */}
      <div className={`w-80 h-full p-8 flex flex-col gap-8 z-20 ${glassClass} border-l-0 rounded-none bg-slate-900/80`}>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
            <Paintbrush className="text-pink-400" /> Level 2: <span className="text-pink-400">CSS</span>
          </h2>
          <p className="text-slate-400 text-sm">CSS adds beauty. It controls colors, shapes, and textures. Try the magic sliders!</p>
        </div>

        <div className="space-y-6 flex-1">
          {/* Color Picker */}
          <div>
            <label className="text-sm font-bold text-slate-300 mb-3 block uppercase tracking-wider">Paint Color</label>
            <div className="flex gap-3">
              {Object.keys(colors).map(c => (
                <button 
                  key={c}
                  onClick={() => setTheme({...theme, color: c})}
                  className={`w-12 h-12 rounded-full border-2 transition-transform ${theme.color === c ? 'scale-110 border-white' : 'border-transparent scale-90 opacity-50'}`}
                  style={{ background: c === 'slate' ? '#475569' : c === 'purple' ? '#a855f7' : c === 'cyan' ? '#06b6d4' : '#f43f5e' }}
                />
              ))}
            </div>
          </div>

          {/* Corners */}
          <div>
             <label className="text-sm font-bold text-slate-300 mb-3 block uppercase tracking-wider">Shape</label>
             <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
                {['rounded-none', 'rounded-xl', 'rounded-full'].map(r => (
                  <button 
                    key={r} onClick={() => setTheme({...theme, radius: r})}
                    className={`flex-1 py-2 text-sm font-medium transition-colors ${r === 'rounded-none' ? 'rounded-none' : r === 'rounded-xl' ? 'rounded-xl' : 'rounded-full'} ${theme.radius === r ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    {r.split('-')[1] === 'none' ? 'Square' : r.split('-')[1] === 'xl' ? 'Soft' : 'Pill'}
                  </button>
                ))}
             </div>
          </div>

          {/* Glass Toggle */}
          <div>
            <label className="text-sm font-bold text-slate-300 mb-3 flex items-center justify-between uppercase tracking-wider cursor-pointer" onClick={() => setTheme({...theme, glass: !theme.glass})}>
              Glass Material
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${theme.glass ? 'bg-pink-500' : 'bg-slate-700'}`}>
                <motion.div layout className={`w-4 h-4 bg-white rounded-full ${theme.glass ? 'ml-6' : 'ml-0'}`} />
              </div>
            </label>
          </div>
        </div>

        <AnimatePresence>
          {isStyled && (
            <motion.button
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className={`w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_20px_rgba(236,72,153,0.4)] flex justify-center items-center gap-2`}
              onClick={onNext}
            >
              Next Layer: JavaScript <ChevronRight />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative p-12 flex flex-col items-center justify-center z-10">
        <div className="w-full max-w-4xl flex flex-col gap-6">
          {/* Header */}
          <motion.div layoutId="block-nav" className={`w-full h-20 border-2 bg-gradient-to-r flex items-center px-8 transition-all duration-700 ${theme.radius} ${colors[theme.color]} ${theme.glass ? glassClass : ''}`}>
             <div className="w-32 h-6 bg-white/20 rounded-md" />
             <div className="ml-auto flex gap-4">
                <div className="w-16 h-4 bg-white/20 rounded-full" />
                <div className="w-16 h-4 bg-white/20 rounded-full" />
             </div>
          </motion.div>
          
          {/* Hero */}
          <motion.div layoutId="block-hero" className={`w-full h-64 border-2 bg-gradient-to-br flex flex-col items-center justify-center text-center p-8 transition-all duration-700 ${theme.radius} ${colors[theme.color]} ${theme.glass ? glassClass : ''}`}>
              <motion.div layout className="w-3/4 h-12 bg-white/20 rounded-lg mb-4" />
              <motion.div layout className="w-1/2 h-4 bg-white/10 rounded-full mb-8" />
              <motion.div layout className={`w-40 h-12 bg-white/30 ${theme.radius}`} />
          </motion.div>

          {/* Grid */}
          <motion.div layoutId="block-cards" className="w-full grid grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <motion.div key={i} className={`h-40 border-2 bg-gradient-to-b p-4 flex flex-col gap-3 transition-all duration-700 ${theme.radius} ${colors[theme.color]} ${theme.glass ? glassClass : ''}`}>
                <div className={`w-10 h-10 bg-white/20 ${theme.radius}`} />
                <div className="w-full h-4 bg-white/20 rounded-sm mt-auto" />
                <div className="w-2/3 h-4 bg-white/10 rounded-sm" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <Byte 
        mood={isStyled ? "excited" : "sad"} 
        message={isStyled ? "Wow! CSS makes everything look beautiful!" : "It's so... gray. Can you add some Style Magic?"} 
      />
    </motion.div>
  );
};

// --- Scene 3: JavaScript (Behavior) ---
const SceneJS = ({ onNext }) => {
  const [activeTool, setActiveTool] = useState(false);
  const [interactions, setInteractions] = useState({ hero: false, cards: [false, false, false] });
  const [clicks, setClicks] = useState([]); // For visual feedback

  const handleCanvasClick = (e) => {
    if (activeTool) {
      setClicks([...clicks, { x: e.clientX, y: e.clientY, id: Date.now() }]);
    }
  };

  const isComplete = interactions.hero && interactions.cards.every(c => c);

  return (
    <motion.div 
      key="js"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }}
      className="w-full h-full flex bg-indigo-950 relative overflow-hidden"
      onClick={handleCanvasClick}
    >
      {/* Click Visuals */}
      <AnimatePresence>
        {clicks.map(click => <PopEffect key={click.id} x={click.x} y={click.y} />)}
      </AnimatePresence>

      {/* Toolbox */}
      <div className={`w-80 h-full p-8 flex flex-col gap-8 z-30 ${glassClass} border-l-0 rounded-none bg-indigo-900/80`}>
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
            <Zap className="text-yellow-400" /> Level 3: <span className="text-yellow-400">JS</span>
          </h2>
          <p className="text-indigo-200 text-sm">JavaScript brings things to life. It listens for actions and reacts.</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
          <motion.button
            animate={{ 
              boxShadow: activeTool ? "0 0 40px rgba(250,204,21,0.6)" : "0 0 0px rgba(250,204,21,0)",
              scale: activeTool ? 1.05 : 1
            }}
            onClick={() => setActiveTool(!activeTool)}
            className={`w-48 h-48 rounded-full border-4 flex flex-col items-center justify-center gap-4 transition-colors cursor-pointer
              ${activeTool ? 'border-yellow-400 bg-yellow-400/20 text-yellow-300' : 'border-indigo-600 bg-indigo-800 text-indigo-400 hover:border-indigo-400'}`}
          >
            <Wand2 size={48} className={activeTool ? "animate-pulse" : ""} />
            <span className="font-bold text-lg uppercase tracking-widest">{activeTool ? "Logic Active" : "Equip JS"}</span>
          </motion.button>
          
          <p className="text-center mt-6 text-sm text-indigo-300">
            {activeTool ? "Click the elements on the right to attach behaviors!" : "Click to equip the JavaScript Wand."}
          </p>
        </div>

        <AnimatePresence>
          {isComplete && (
            <motion.button
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className={`w-full py-4 rounded-xl font-bold text-indigo-900 bg-gradient-to-r from-yellow-300 to-yellow-500 shadow-[0_0_20px_rgba(250,204,21,0.5)] flex justify-center items-center gap-2`}
              onClick={onNext}
            >
              Enter The Studio <ChevronRight />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Canvas */}
      <div className={`flex-1 relative p-12 flex flex-col items-center justify-center z-10 transition-colors duration-500 ${activeTool ? 'bg-indigo-950/50' : 'bg-transparent'}`}>
        <div className="w-full max-w-4xl flex flex-col gap-6">
          
          {/* Interactive Hero */}
          <motion.div 
            className={`w-full h-64 rounded-3xl border-2 flex flex-col items-center justify-center relative overflow-hidden transition-all
              ${interactions.hero ? 'border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)] bg-gradient-to-br from-indigo-900 to-blue-900' : 'border-indigo-700 bg-indigo-900/50'}
              ${activeTool && !interactions.hero ? 'cursor-pointer hover:border-yellow-400/50' : ''}
            `}
            onClick={(e) => {
              if(activeTool && !interactions.hero) {
                e.stopPropagation();
                setInteractions({...interactions, hero: true});
              }
            }}
          >
            {/* JS Logic Node Visual */}
            <AnimatePresence>
               {interactions.hero && (
                 <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 z-20">
                   <Zap size={12} /> onClick = playConfetti()
                 </motion.div>
               )}
            </AnimatePresence>

            <h3 className="text-3xl font-bold text-white z-10">Welcome to the Future</h3>
            
            <motion.button 
              whileHover={interactions.hero ? { scale: 1.1 } : {}}
              whileTap={interactions.hero ? { scale: 0.9 } : {}}
              onClick={(e) => {
                if(interactions.hero) {
                  e.stopPropagation();
                  // Simulate action (e.g., adding many clicks quickly)
                  const newClicks = Array.from({length: 10}).map((_, i) => ({
                    x: e.clientX + (Math.random() - 0.5) * 200, 
                    y: e.clientY + (Math.random() - 0.5) * 200, 
                    id: Date.now() + i
                  }));
                  setClicks([...clicks, ...newClicks]);
                }
              }}
              className={`mt-6 px-8 py-3 rounded-full font-bold z-10 transition-colors
                ${interactions.hero ? 'bg-yellow-400 text-indigo-900 shadow-[0_0_15px_#facc15]' : 'bg-indigo-700 text-indigo-300'}`}
            >
              {interactions.hero ? "Launch Sequence" : "Inactive Button"}
            </motion.button>
          </motion.div>

          {/* Interactive Cards */}
          <div className="w-full grid grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => (
              <motion.div 
                key={idx}
                animate={interactions.cards[idx] ? { rotateY: 180 } : { rotateY: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                className={`h-48 relative ${activeTool && !interactions.cards[idx] ? 'cursor-pointer hover:scale-105' : ''} transition-transform`}
                onClick={(e) => {
                  if (activeTool && !interactions.cards[idx]) {
                    e.stopPropagation();
                    const newCards = [...interactions.cards];
                    newCards[idx] = true;
                    setInteractions({...interactions, cards: newCards});
                  }
                }}
              >
                {/* Front */}
                <div className={`absolute inset-0 rounded-2xl border-2 flex flex-col items-center justify-center backface-hidden
                  ${interactions.cards[idx] ? 'border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.2)]' : 'border-indigo-700 bg-indigo-900/50'}`}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <Box className={interactions.cards[idx] ? "text-yellow-400 mb-2" : "text-indigo-600 mb-2"} size={32} />
                  <span className="text-indigo-300 font-medium">Card {idx + 1}</span>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex flex-col items-center justify-center backface-hidden text-indigo-900 font-bold"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <Zap size={32} className="mb-2" />
                  <span>Activated!</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Byte 
        mood={isComplete ? "excited" : activeTool ? "neutral" : "sad"} 
        message={
          isComplete ? "IT'S ALIVE! Every click does something now!" : 
          activeTool ? "Good! Now click the elements to inject JavaScript logic." :
          "It looks nice, but buttons don't do anything... We need behavior."
        } 
      />
    </motion.div>
  );
};

// --- Scene 4/5: The Studio (Code & Preview) ---
const SceneStudio = ({ onNext }) => {
  const [codeValues, setCodeValues] = useState({
    title: "My Awesome Space",
    bgColor: "#0f172a", // slate-900
    btnColor: "#8b5cf6", // violet-500
  });

  const [activeTab, setActiveTab] = useState('html');

  const updateCode = (key, val) => setCodeValues(prev => ({ ...prev, [key]: val }));

  return (
    <motion.div 
      key="studio"
      initial={{ opacity: 0, y: '100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", damping: 20, stiffness: 80 }}
      className="w-full h-full flex flex-col bg-[#1e1e1e] font-sans relative overflow-hidden" // Standard editor dark theme
    >
      {/* Header */}
      <div className="h-12 bg-[#2d2d2d] border-b border-[#3d3d3d] flex items-center px-4 justify-between">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="text-gray-400 text-sm font-mono flex gap-4">
          <button className={`px-2 ${activeTab === 'html' ? 'text-white border-b-2 border-blue-500' : ''}`} onClick={() => setActiveTab('html')}>index.html</button>
          <button className={`px-2 ${activeTab === 'css' ? 'text-white border-b-2 border-pink-500' : ''}`} onClick={() => setActiveTab('css')}>style.css</button>
        </div>
        <button onClick={onNext} className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-1 rounded font-bold transition-colors">
          Publish Site
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Fake Editor */}
        <div className="w-1/2 h-full bg-[#1e1e1e] p-6 font-mono text-sm overflow-y-auto border-r border-[#3d3d3d] text-gray-300 relative">
           
           {activeTab === 'html' && (
             <motion.div initial={{opacity: 0}} animate={{opacity:1}}>
               <div className="text-gray-500 mb-2">{'<!-- Edit the text inside the tags -->'}</div>
               <div><span className="text-blue-400">&lt;div</span> <span className="text-blue-300">class=</span><span className="text-orange-300">"hero"</span><span className="text-blue-400">&gt;</span></div>
               <div className="pl-4">
                 <span className="text-blue-400">&lt;h1&gt;</span>
                 <input 
                   value={codeValues.title} 
                   onChange={(e) => updateCode('title', e.target.value)}
                   className="bg-transparent border-b border-gray-600 outline-none text-white w-48 focus:border-blue-500"
                 />
                 <span className="text-blue-400">&lt;/h1&gt;</span>
               </div>
               <div className="pl-4 mt-2">
                 <span className="text-blue-400">&lt;button</span> <span className="text-blue-300">id=</span><span className="text-orange-300">"main-btn"</span><span className="text-blue-400">&gt;</span>
                 <span className="text-white">Explore</span>
                 <span className="text-blue-400">&lt;/button&gt;</span>
               </div>
               <div><span className="text-blue-400">&lt;/div&gt;</span></div>
             </motion.div>
           )}

           {activeTab === 'css' && (
             <motion.div initial={{opacity: 0}} animate={{opacity:1}}>
               <div className="text-gray-500 mb-2">/* Change the hex colors to see live updates */</div>
               <div><span className="text-yellow-400">body</span> {'{'}</div>
               <div className="pl-4 flex items-center gap-2">
                 <span className="text-blue-300">background-color:</span> 
                 <input type="color" value={codeValues.bgColor} onChange={(e) => updateCode('bgColor', e.target.value)} className="w-6 h-6 p-0 border-0 bg-transparent rounded cursor-pointer" />
                 <span className="text-orange-300">{codeValues.bgColor}</span>;
               </div>
               <div>{'}'}</div>
               
               <div className="mt-4"><span className="text-yellow-400">#main-btn</span> {'{'}</div>
               <div className="pl-4 flex items-center gap-2">
                 <span className="text-blue-300">background:</span>
                 <input type="color" value={codeValues.btnColor} onChange={(e) => updateCode('btnColor', e.target.value)} className="w-6 h-6 p-0 border-0 bg-transparent rounded cursor-pointer" />
                 <span className="text-orange-300">{codeValues.btnColor}</span>;
               </div>
               <div className="pl-4"><span className="text-blue-300">border-radius:</span> <span className="text-green-300">99px</span>;</div>
               <div className="pl-4"><span className="text-blue-300">transition:</span> <span className="text-green-300">all 0.3s ease</span>;</div>
               <div>{'}'}</div>
             </motion.div>
           )}
           
           {/* Decorative cursor */}
           <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="absolute w-2 h-4 bg-gray-400 ml-1 mt-2 inline-block relative top-1"/>
        </div>

        {/* Live Preview */}
        <div className="w-1/2 h-full relative overflow-hidden" style={{ backgroundColor: codeValues.bgColor }}>
          <div className="absolute top-4 left-4 text-xs font-bold text-white/30 uppercase tracking-widest border border-white/10 px-2 py-1 rounded bg-black/20 backdrop-blur-md z-20">Live Preview</div>
          
          <div className="w-full h-full flex flex-col items-center justify-center p-12 transition-colors duration-300 relative" style={{ perspective: '1000px' }}>
            
            {/* Cinematic 3D Background Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
               <motion.div 
                 animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute w-[150%] h-[150%] opacity-30"
                 style={{ background: `conic-gradient(from 0deg, transparent, rgba(255,255,255,0.1) 90deg, transparent)` }}
               />
               <motion.div 
                 animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }} transition={{ duration: 4, repeat: Infinity }}
                 className="absolute w-96 h-96 rounded-full blur-[100px] mix-blend-screen opacity-60"
                 style={{ backgroundColor: codeValues.btnColor }} 
               />
               {/* 3D Grid Floor */}
               <div 
                 className="absolute bottom-0 w-[200%] h-[100%] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_top,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem] transform-gpu origin-bottom opacity-40 translate-y-1/4"
                 style={{ transform: 'rotateX(75deg)' }}
               />
            </div>

            {/* Content */}
            <div className="z-10 flex flex-col items-center transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
              <motion.h1 
                key={codeValues.title} // Force re-render for animation on change
                initial={{ y: 30, opacity: 0, rotateX: 45, scale: 0.9 }} animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.6 }}
                className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-12 text-center"
                style={{ filter: `drop-shadow(0 20px 30px ${codeValues.btnColor}80)` }}
              >
                {codeValues.title || "Empty Text"}
              </motion.h1>
              
              <motion.button 
                whileHover={{ scale: 1.05, filter: "brightness(1.2) drop-shadow(0 0 30px rgba(255,255,255,0.3))" }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 text-white font-bold text-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 transition-all duration-300 rounded-full backdrop-blur-2xl relative overflow-hidden group"
                style={{ backgroundColor: `${codeValues.btnColor}aa` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                Explore
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <Byte mood="excited" message="Now YOU are the creator! Change the text and colors to see them update instantly." position="bottom-left" />
    </motion.div>
  );
};

// --- Scene 6: Finale Showcase ---
const SceneFinale = ({ reset }) => {
  return (
    <motion.div 
      key="finale"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden"
    >
      {/* Ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-gradient-to-b from-blue-600/30 via-purple-600/20 to-transparent blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ y: 50, opacity: 0, scale: 0.9 }} 
        animate={{ y: 0, opacity: 1, scale: 1 }} 
        transition={{ delay: 0.5, duration: 1, type: 'spring' }}
        className="text-center z-20 mb-12"
      >
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }} transition={{ delay: 1, type: "spring", damping: 10 }}
          className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(250,204,21,0.5)]"
        >
          <span className="text-4xl">🏆</span>
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">
          Web Creator <span className={neonTextClass}>Unlocked</span>
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          HTML gave it structure. CSS gave it personality. JavaScript gave it life. <br/>
          You now have the power to build anything.
        </p>
      </motion.div>

      {/* 3D Browser Mockup Showcase */}
      <div className="relative w-full max-w-4xl h-[400px] perspective-[2000px] z-10 flex justify-center mt-8">
        <motion.div 
          initial={{ rotateX: 60, rotateY: 0, rotateZ: -20, y: 100, opacity: 0, scale: 0.5 }}
          animate={{ rotateX: 15, rotateY: -10, rotateZ: 5, y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
          whileHover={{ rotateX: 5, rotateY: 0, rotateZ: 0, scale: 1.05 }} // Interactive 3D hover
          className="w-[800px] h-[500px] bg-slate-900 rounded-2xl border border-white/20 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col transform-gpu"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Browser Chrome */}
          <div className="h-12 bg-slate-800 flex items-center px-4 gap-2 border-b border-slate-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex-1 mx-4 bg-slate-900 rounded-md h-6 flex items-center justify-center text-xs text-slate-500 font-mono">
              localhost:3000
            </div>
          </div>
          
          {/* Site Content (Simulated complex site) */}
          <div className="flex-1 bg-gradient-to-br from-indigo-950 via-slate-900 to-black p-8 flex flex-col gap-8 relative overflow-hidden">
            {/* Animated background elements */}
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] border border-white/5 rounded-full" />
            
            <header className="flex justify-between items-center z-10">
              <div className="w-12 h-12 bg-white/10 rounded-xl backdrop-blur-md" />
              <div className="flex gap-4">
                <div className="w-20 h-4 bg-white/10 rounded-full" />
                <div className="w-20 h-4 bg-white/10 rounded-full" />
              </div>
            </header>
            
            <div className="flex-1 flex flex-col items-center justify-center z-10">
              <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity }} className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-6">
                Limitless Creation
              </motion.div>
              <div className="w-96 h-4 bg-white/10 rounded-full mb-8" />
              <button className="px-8 py-3 bg-white text-black rounded-full font-bold shadow-[0_0_30px_rgba(255,255,255,0.3)]">Get Started</button>
            </div>

            <div className="grid grid-cols-3 gap-6 z-10">
              {[1,2,3].map(i => (
                <div key={i} className="h-32 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-4">
                   <div className="w-10 h-10 bg-white/10 rounded-full mb-4" />
                   <div className="w-full h-2 bg-white/10 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}
        onClick={reset}
        className="mt-12 text-slate-400 hover:text-white flex items-center gap-2 z-20 transition-colors"
      >
        <Play size={16} /> Replay Simulation
      </motion.button>
    </motion.div>
  );
};

// --- Main App Controller ---
export default function BuildTheWebLesson({ isActive = true }: { isActive?: boolean }) {
  const [level, setLevel] = useState(0);
  
  const levels = [
    { component: SceneIntro, name: "Start" },
    { component: SceneHTML, name: "HTML" },
    { component: SceneCSS, name: "CSS" },
    { component: SceneJS, name: "JS" },
    { component: SceneStudio, name: "Studio" },
    { component: SceneFinale, name: "Showcase" },
  ];

  const CurrentScene = levels[level].component;

  const handleNext = () => {
    if (level < levels.length - 1) setLevel(l => l + 1);
  };

  const handleReset = () => setLevel(0);

  return (
    <div className="w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-cyan-500/30">
      
      {/* Main Scene Viewer */}
      <AnimatePresence mode="wait">
        <CurrentScene key={level} onNext={handleNext} reset={handleReset} />
      </AnimatePresence>

      {/* Global Progress UI (Hidden in Intro and Finale) */}
      <AnimatePresence>
        {level > 0 && level < levels.length - 1 && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-2xl"
          >
            {levels.slice(1, levels.length - 1).map((lvl, idx) => {
              const actualLevel = idx + 1;
              const isActive = actualLevel === level;
              const isPast = actualLevel < level;
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 font-bold text-sm tracking-widest uppercase transition-colors
                    ${isActive ? 'text-white' : isPast ? 'text-slate-500' : 'text-slate-700'}`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs
                      ${isActive ? 'bg-cyan-500 text-black' : isPast ? 'bg-slate-700 text-white' : 'border border-slate-700'}`}
                    >
                      {actualLevel}
                    </span>
                    <span className="hidden md:inline">{lvl.name}</span>
                  </div>
                  {idx < levels.length - 3 && <div className="w-8 h-px bg-slate-800" />}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}