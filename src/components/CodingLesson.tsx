import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { 
  Zap, Lightbulb, Tv, Coffee, Car, Play, Check, X, 
  ChefHat, Pizza, Sandwich, Utensils, 
  ArrowRight, ArrowDown, ArrowUp, ArrowLeft, Bot, Package, 
  Map, Compass, Mountain, Tent, 
  FerrisWheel, Castle, Trees, Music, Sparkles, Star, 
  Smile, Home, Flag
} from 'lucide-react';

// --- AUDIO SYNTHESIZER (Web Audio API) ---
// Procedurally generates sounds so we don't need external files
const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();

const playTone = (freq, type, duration, vol = 0.1) => {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
};

const sounds = {
  hover: () => playTone(600, 'sine', 0.1, 0.05),
  click: () => playTone(800, 'triangle', 0.1, 0.1),
  success: () => {
    playTone(440, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(554, 'sine', 0.1, 0.1), 100);
    setTimeout(() => playTone(659, 'sine', 0.3, 0.1), 200);
  },
  error: () => {
    playTone(300, 'sawtooth', 0.2, 0.1);
    setTimeout(() => playTone(250, 'sawtooth', 0.3, 0.1), 150);
  },
  magic: () => {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => playTone(800 + Math.random() * 800, 'sine', 0.1, 0.05), i * 30);
    }
  },
  boop: () => playTone(400, 'square', 0.1, 0.05)
};

// --- PARTICLE SYSTEM ---
const Particles = ({ active, x, y, color = '#FFD700' }) => {
  if (!active) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-50">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x, y, scale: 1, opacity: 1 }}
          animate={{ 
            x: x + (Math.random() - 0.5) * 200, 
            y: y + (Math.random() - 0.5) * 200,
            scale: 0,
            opacity: 0
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute w-3 h-3 rounded-full"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

// --- BYTE THE ROBOT COMPONENT ---
const Byte = ({ text, mood = "neutral", show = true, subtext = "" }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="absolute bottom-8 right-8 z-40 flex flex-col items-end gap-2 opacity-50 scale-[0.6] origin-bottom-right transition-all duration-300 hover:opacity-100 hover:scale-75"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="relative"
          >
            <div className="w-20 h-24 bg-white rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.5)] border-4 border-slate-200 flex flex-col items-center justify-center p-2">
               {/* Antenna */}
               <div className="absolute -top-4 w-2 h-4 bg-slate-300 rounded-t-full">
                 <div className="absolute -top-2 -left-1 w-4 h-4 bg-blue-400 rounded-full animate-pulse" />
               </div>
               {/* Face/Screen */}
               <div className="w-full h-12 bg-slate-900 rounded-lg flex items-center justify-center gap-2 overflow-hidden relative">
                  <div className="absolute inset-0 bg-blue-500/20 shadow-[inset_0_0_10px_rgba(0,100,255,0.5)]" />
                  {mood === "neutral" && (
                    <>
                      <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]" />
                      <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]" />
                    </>
                  )}
                  {mood === "happy" && (
                    <>
                      <div className="w-4 h-2 bg-green-400 rounded-t-full shadow-[0_0_8px_#4ade80]" />
                      <div className="w-4 h-2 bg-green-400 rounded-t-full shadow-[0_0_8px_#4ade80]" />
                    </>
                  )}
                  {mood === "confused" && (
                     <>
                      <div className="w-3 h-1 bg-yellow-400 transform -rotate-45" />
                      <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                    </>
                  )}
                  {mood === "sad" && (
                    <>
                      <div className="w-4 h-2 bg-blue-400 rounded-b-full mt-2" />
                      <div className="w-4 h-2 bg-blue-400 rounded-b-full mt-2" />
                    </>
                  )}
               </div>
               <div className="mt-2 w-8 h-1 bg-slate-200 rounded-full" />
            </div>
          </motion.div>
          
          {(text || subtext) && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, x: -20 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              className="bg-white/90 backdrop-blur-md text-slate-800 p-4 rounded-2xl rounded-br-none shadow-xl border border-white/50 max-w-md"
            >
              <p className="text-xl font-bold font-sans tracking-tight">{text}</p>
              {subtext && <p className="text-sm text-slate-500 mt-1 font-medium">{subtext}</p>}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- SCENE 0: INTRO ---
const SceneIntro = ({ onComplete }) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black text-white p-8 text-center relative overflow-hidden">
      {/* Background ambient particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10 flex flex-col items-center"
      >
        <div className="mb-8 relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border-2 border-dashed border-blue-500/30 rounded-full"
          />
          <div className="w-32 h-32 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.5)] flex items-center justify-center transform rotate-3">
             <Sparkles className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 drop-shadow-lg">
          What is Coding?
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-medium mb-12 max-w-2xl">
          An interactive journey to discover the secret language of the modern world. No technical skills required.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sounds.magic();
            onComplete();
          }}
          className="group relative px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-xl flex items-center gap-3 overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
        >
          <span className="relative z-10">Start the Adventure</span>
          <Play className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </motion.div>
    </div>
  );
};

// --- SCENE 1: THE WORLD RUNS ON INSTRUCTIONS ---
const Scene1 = ({ onComplete }) => {
  const [found, setFound] = useState([]);
  const [particleReq, setParticleReq] = useState(null);
  
  const interactables = [
    { id: 'tv', icon: Tv, label: 'Television', color: 'from-blue-400 to-blue-600', pos: 'top-[20%] left-[20%]' },
    { id: 'light', icon: Lightbulb, label: 'Lamp', color: 'from-yellow-400 to-orange-500', pos: 'top-[15%] right-[25%]' },
    { id: 'coffee', icon: Coffee, label: 'Coffee Maker', color: 'from-amber-700 to-amber-900', pos: 'bottom-[30%] left-[15%]' },
    { id: 'car', icon: Car, label: 'Traffic Light', color: 'from-red-500 to-red-600', pos: 'bottom-[25%] right-[20%]' },
    { id: 'atm', icon: Zap, label: 'ATM', color: 'from-green-400 to-emerald-600', pos: 'top-[50%] left-[45%]' },
  ];

  const targetCount = interactables.length;

  const handleClick = (e, id) => {
    if (!found.includes(id)) {
      sounds.success();
      setFound([...found, id]);
      setParticleReq({ x: e.clientX, y: e.clientY, active: true, id: Date.now() });
      setTimeout(() => setParticleReq(null), 1000);
    } else {
      sounds.boop();
    }
  };

  const isComplete = found.length === targetCount;

  return (
    <div className="h-full w-full bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black relative overflow-hidden flex items-center justify-center">
      {particleReq && <Particles x={particleReq.x} y={particleReq.y} active={true} color="#4ade80" />}
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative w-full max-w-4xl h-[80vh] bg-white/5 backdrop-blur-3xl rounded-3xl border border-white/10 shadow-2xl p-8 overflow-hidden">
        <h2 className="text-3xl font-bold text-white mb-2 text-center drop-shadow-md">The World Runs on Instructions</h2>
        <p className="text-blue-200 text-center mb-8 font-medium">Click objects to see what happens. Find them all! ({found.length}/{targetCount})</p>

        {/* Scene Objects */}
        {interactables.map((item) => {
          const isFound = found.includes(item.id);
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              className={`absolute ${item.pos} group flex flex-col items-center gap-2`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => handleClick(e, item.id)}
              onMouseEnter={sounds.hover}
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-lg border-2 ${isFound ? 'border-green-400 bg-white/20' : 'border-white/20 bg-white/5 group-hover:bg-white/10'}`}>
                <Icon className={`w-10 h-10 transition-all duration-500 ${isFound ? 'text-green-400 scale-110 drop-shadow-[0_0_15px_rgba(74,222,128,0.8)]' : 'text-slate-400'}`} />
              </div>
              <span className={`text-sm font-bold px-3 py-1 rounded-full transition-all duration-300 ${isFound ? 'bg-green-400/20 text-green-300' : 'bg-black/50 text-slate-300 opacity-0 group-hover:opacity-100'}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}

        {/* Success Overlay */}
        <AnimatePresence>
          {isComplete && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-20"
            >
               <motion.div 
                 initial={{ scale: 0.8, y: 20 }}
                 animate={{ scale: 1, y: 0 }}
                 className="text-center"
               >
                  <h3 className="text-5xl font-extrabold text-white mb-6 drop-shadow-lg">Instructions make things happen.</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { sounds.magic(); onComplete(); }}
                    className="px-8 py-4 bg-green-500 hover:bg-green-400 text-white rounded-full font-bold text-xl flex items-center gap-2 mx-auto shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                  >
                    Next Discovery <ArrowRight />
                  </motion.button>
               </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Byte 
        text={isComplete ? "Nothing happened by magic!" : "Look around. Things react when you give them a signal."} 
        subtext={isComplete ? "Everything followed an instruction." : ""}
        mood={isComplete ? "happy" : "neutral"} 
      />
    </div>
  );
};

// --- SCENE 2: GIVE BETTER INSTRUCTIONS (Chef) ---
const Scene2 = ({ onComplete }) => {
  const [sequence, setSequence] = useState([]);
  const targetSequence = ['bread', 'meat', 'cheese', 'bread'];
  const [status, setStatus] = useState('idle'); // idle, working, success, fail
  
  const ingredients = [
    { id: 'bread', label: 'Bread', color: 'bg-amber-200 text-amber-900' },
    { id: 'meat', label: 'Patty', color: 'bg-orange-800 text-white' },
    { id: 'cheese', label: 'Cheese', color: 'bg-yellow-400 text-yellow-900' },
    { id: 'lettuce', label: 'Lettuce', color: 'bg-green-400 text-green-900' },
  ];

  const addToSequence = (id) => {
    if (sequence.length < 4 && status === 'idle') {
      sounds.click();
      setSequence([...sequence, id]);
    }
  };

  const undo = () => {
    if (sequence.length > 0 && status === 'idle') {
      sounds.boop();
      setSequence(sequence.slice(0, -1));
    }
  };

  const checkRecipe = () => {
    setStatus('working');
    sounds.magic();
    
    setTimeout(() => {
      const isCorrect = JSON.stringify(sequence) === JSON.stringify(targetSequence);
      if (isCorrect) {
        setStatus('success');
        sounds.success();
      } else {
        setStatus('fail');
        sounds.error();
        setTimeout(() => {
          setSequence([]);
          setStatus('idle');
        }, 2000);
      }
    }, 1500);
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-orange-100 to-amber-50 relative overflow-hidden flex flex-col items-center justify-center p-8">
      
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10">
        
        {/* Left Side: Chef & Assembly */}
        <div className="bg-white rounded-3xl p-8 shadow-xl flex flex-col items-center border border-amber-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-full opacity-50 pointer-events-none" />
          
          <ChefHat className={`w-24 h-24 mb-6 transition-colors duration-500 ${status === 'fail' ? 'text-red-500' : status === 'success' ? 'text-green-500' : 'text-amber-500'}`} />
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Build a Cheeseburger</h2>
          <p className="text-slate-500 mb-8 font-medium">Order matters! Bottom to top.</p>

          {/* Platter (Target area) */}
          <div className="w-full h-64 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col-reverse items-center justify-start py-4 gap-2 relative">
             {status === 'working' && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl">
                   <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                     <Utensils className="w-10 h-10 text-amber-500" />
                   </motion.div>
                   <p className="mt-2 font-bold text-amber-600">Following instructions...</p>
                </div>
             )}
             
             {sequence.map((item, index) => {
               const ing = ingredients.find(i => i.id === item);
               return (
                 <motion.div
                   initial={{ opacity: 0, y: -20, scale: 0.8 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   layout
                   key={index}
                   className={`w-3/4 py-3 rounded-lg text-center font-bold shadow-sm ${ing.color}`}
                 >
                   {ing.label}
                 </motion.div>
               );
             })}
             {sequence.length === 0 && <span className="text-slate-400 font-medium my-auto">Empty Plate</span>}
          </div>

          <div className="flex gap-4 mt-6 w-full">
             <button 
               onClick={undo}
               disabled={sequence.length === 0 || status !== 'idle'}
               className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl disabled:opacity-50 hover:bg-slate-200 transition-colors"
             >
               Undo
             </button>
             <button 
               onClick={checkRecipe}
               disabled={sequence.length !== 4 || status !== 'idle'}
               className="flex-[2] py-3 bg-amber-500 text-white font-bold rounded-xl disabled:opacity-50 hover:bg-amber-600 transition-colors shadow-md shadow-amber-500/20"
             >
               Make it!
             </button>
          </div>
        </div>

        {/* Right Side: Ingredient Choices */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-slate-700">Give Instructions (Add item)</h3>
          <div className="grid grid-cols-2 gap-4">
            {ingredients.map((ing) => (
              <motion.button
                key={ing.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addToSequence(ing.id)}
                disabled={status !== 'idle' || sequence.length >= 4}
                onMouseEnter={sounds.hover}
                className={`h-24 rounded-2xl flex flex-col items-center justify-center gap-2 font-bold text-lg shadow-md transition-shadow hover:shadow-lg disabled:opacity-50 disabled:scale-100 ${ing.color}`}
              >
                {ing.id === 'bread' && <Sandwich className="w-8 h-8" />}
                {ing.id === 'meat' && <div className="w-8 h-3 bg-black/20 rounded-full" />}
                {ing.id === 'cheese' && <div className="w-8 h-8 bg-yellow-300 rotate-12" />}
                {ing.id === 'lettuce' && <div className="w-8 h-4 bg-green-500 rounded-full blur-[1px]" />}
                {ing.label}
              </motion.button>
            ))}
          </div>
        </div>

      </div>

      {status === 'success' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 z-30 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center"
        >
           <h3 className="text-6xl font-extrabold text-white mb-4 drop-shadow-xl">Perfect Order!</h3>
           <p className="text-2xl text-amber-200 font-medium mb-8">Computers don't guess. They follow your steps exactly.</p>
           <button
             onClick={() => { sounds.magic(); onComplete(); }}
             className="px-10 py-5 bg-white text-amber-600 rounded-full font-bold text-2xl flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
           >
             Next Lesson <ArrowRight />
           </button>
        </motion.div>
      )}

      <Byte 
        text={status === 'fail' ? "Oops! That's not a cheeseburger." : "The clearer the instruction..."}
        subtext={status === 'fail' ? "Try checking the order of steps." : "...the better the result."}
        mood={status === 'fail' ? "confused" : status === 'success' ? "happy" : "neutral"}
      />
    </div>
  );
};

// --- SCENE 3: ROBOT DELIVERY (Step-by-step thinking) ---
const Scene3 = ({ onComplete }) => {
  const [path, setPath] = useState([]);
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, running, success, fail

  // Grid is 4x4. Start (0,0), Target (3,2)
  const targetPos = { x: 3, y: 2 };
  
  const commands = [
    { id: 'right', icon: ArrowRight, label: 'Right' },
    { id: 'down', icon: ArrowDown, label: 'Down' },
    { id: 'left', icon: ArrowLeft, label: 'Left' },
    { id: 'up', icon: ArrowUp, label: 'Up' },
  ];

  const addCommand = (cmd) => {
    if (path.length < 8 && !isRunning) {
      sounds.click();
      setPath([...path, cmd]);
    }
  };

  const reset = () => {
    sounds.boop();
    setPath([]);
    setRobotPos({ x: 0, y: 0 });
    setStatus('idle');
    setIsRunning(false);
  };

  const executePath = async () => {
    setIsRunning(true);
    setStatus('running');
    let currentX = 0;
    let currentY = 0;
    let failed = false;

    for (let i = 0; i < path.length; i++) {
      sounds.hover();
      const cmd = path[i];
      if (cmd === 'right') currentX += 1;
      if (cmd === 'left') currentX -= 1;
      if (cmd === 'down') currentY += 1;
      if (cmd === 'up') currentY -= 1;

      // Bounds check (simulated walls)
      if (currentX < 0 || currentX > 3 || currentY < 0 || currentY > 3) {
        failed = true;
        break;
      }

      setRobotPos({ x: currentX, y: currentY });
      await new Promise(r => setTimeout(r, 600)); // Animation delay
    }

    if (failed || (currentX !== targetPos.x || currentY !== targetPos.y)) {
      sounds.error();
      setStatus('fail');
    } else {
      sounds.success();
      setStatus('success');
    }
    setIsRunning(false);
  };

  return (
    <div className="h-full w-full bg-slate-900 relative overflow-hidden flex flex-col items-center p-8 font-sans">
      
      {/* Decorative tech background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-900/40 via-slate-900 to-black pointer-events-none" />
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(90deg, #2dd4bf 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <h2 className="text-4xl font-extrabold text-white mb-2 z-10 drop-shadow-md mt-4">Step-by-Step Delivery</h2>
      <p className="text-teal-400 mb-8 z-10 font-medium text-lg">Give instructions to guide the package to the goal.</p>

      <div className="flex flex-col lg:flex-row gap-12 w-full max-w-5xl z-10">
        
        {/* Game Board */}
        <div className="flex-1 bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-teal-500/30 shadow-[0_0_30px_rgba(20,184,166,0.1)] relative">
          <div className="grid grid-cols-4 grid-rows-4 gap-2 w-full aspect-square bg-slate-900/50 p-2 rounded-2xl relative">
            
            {/* Grid Cells */}
            {[...Array(16)].map((_, i) => (
              <div key={i} className="bg-slate-800 rounded-xl border border-white/5 flex items-center justify-center text-white/10 font-bold text-xs">
                 {/* {i%4},{Math.floor(i/4)} */}
              </div>
            ))}

            {/* Target */}
            <div 
              className="absolute w-1/4 h-1/4 p-3 z-10 flex flex-col items-center justify-center text-teal-400"
              style={{ left: `${targetPos.x * 25}%`, top: `${targetPos.y * 25}%` }}
            >
              <div className="w-full h-full border-4 border-dashed border-teal-500/50 rounded-xl flex items-center justify-center bg-teal-500/10 animate-pulse">
                <Home className="w-8 h-8" />
              </div>
            </div>

            {/* Robot */}
            <motion.div 
              className="absolute w-1/4 h-1/4 p-2 z-20"
              animate={{ left: `${robotPos.x * 25}%`, top: `${robotPos.y * 25}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              <div className={`w-full h-full rounded-xl flex items-center justify-center shadow-lg border-2 ${status === 'fail' ? 'bg-red-500 border-red-300' : 'bg-teal-500 border-teal-300'}`}>
                <Package className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full lg:w-96 flex flex-col gap-6">
          
          <div className="bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-700 h-64 flex flex-col">
            <h3 className="text-white font-bold mb-4">Your Instructions</h3>
            <div className="flex-1 flex flex-wrap content-start gap-2 overflow-y-auto">
              <AnimatePresence>
                {path.length === 0 && <p className="text-slate-500 italic w-full text-center mt-8 font-medium">Add instructions below</p>}
                {path.map((cmd, i) => {
                  const CommandIcon = commands.find(c => c.id === cmd).icon;
                  return (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      key={i}
                      className="bg-slate-700 text-teal-300 px-3 py-2 rounded-lg flex items-center gap-1 font-bold text-sm shadow-sm border border-slate-600"
                    >
                      <span>{i+1}.</span> <CommandIcon className="w-4 h-4" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {commands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={() => addCommand(cmd.id)}
                  disabled={isRunning || path.length >= 8}
                  onMouseEnter={sounds.hover}
                  className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white p-4 rounded-2xl flex flex-col items-center justify-center gap-1 transition-colors border border-slate-600 hover:border-teal-500"
                >
                  <Icon className="w-6 h-6 text-teal-400" />
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <button 
              onClick={reset}
              disabled={isRunning}
              className="flex-1 py-4 bg-slate-700 text-white font-bold rounded-2xl hover:bg-slate-600 transition-colors border border-slate-600 disabled:opacity-50"
            >
              Clear
            </button>
            <button 
              onClick={executePath}
              disabled={isRunning || path.length === 0}
              className="flex-[2] py-4 bg-teal-500 text-white font-bold rounded-2xl hover:bg-teal-400 transition-colors shadow-[0_0_15px_rgba(20,184,166,0.4)] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" /> Run Instructions
            </button>
          </div>

        </div>
      </div>

      {status === 'success' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-30 bg-teal-900/90 backdrop-blur-md flex flex-col items-center justify-center"
        >
           <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
             <Check className="w-32 h-32 text-green-400 mb-6 drop-shadow-[0_0_20px_rgba(74,222,128,0.5)]" />
           </motion.div>
           <h3 className="text-5xl font-extrabold text-white mb-4">Delivery Complete!</h3>
           <p className="text-2xl text-teal-200 font-medium mb-12">Missing even one tiny step changes everything.</p>
           <button
             onClick={() => { sounds.magic(); onComplete(); }}
             className="px-10 py-5 bg-white text-teal-900 rounded-full font-bold text-2xl flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
           >
             Continue Journey <ArrowRight />
           </button>
        </motion.div>
      )}

      <Byte 
        text={status === 'fail' ? "Oh no! We missed a step." : "Tell the package exactly how to reach the goal."}
        subtext={status === 'fail' ? "Clear the instructions and try a different path." : "Think one move at a time."}
        mood={status === 'fail' ? "sad" : status === 'success' ? "happy" : "neutral"}
      />
    </div>
  );
};

// --- SCENE 4: THE THEME PARK (Creating Experiences) ---
const Scene4 = ({ onComplete }) => {
  const [parkState, setParkState] = useState({
    wheel: false,
    castle: false,
    trees: false,
    fireworks: false,
  });

  const toggleFeature = (key) => {
    if (!parkState[key]) {
      sounds.success();
      setParkState(prev => ({ ...prev, [key]: true }));
    }
  };

  const isComplete = Object.values(parkState).every(Boolean);

  return (
    <div className="h-full w-full bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-900 relative overflow-hidden flex flex-col items-center justify-between pb-32">
      
      <div className="w-full text-center pt-12 z-20">
        <h2 className="text-4xl font-extrabold text-white mb-2 drop-shadow-lg">Build Your Dream Park</h2>
        <p className="text-purple-300 font-medium text-lg">Every element needs an instruction to appear.</p>
      </div>

      {/* The Park Canvas */}
      <div className="flex-1 w-full relative z-10">
        
        {/* Base Island */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-800/50 rounded-[100%] blur-xl shadow-[0_0_100px_rgba(16,185,129,0.2)]" />
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-emerald-600 rounded-[100%] border-t-8 border-emerald-400/50 shadow-2xl flex items-center justify-center">
           {!isComplete && <span className="text-emerald-900/50 font-bold text-2xl tracking-widest uppercase">Empty Land</span>}
        </div>

        {/* Elements */}
        <AnimatePresence>
          {parkState.castle && (
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.5 }} 
              animate={{ y: 0, opacity: 1, scale: 1 }} 
              className="absolute bottom-[100px] left-1/2 -translate-x-1/2 -ml-32 text-pink-300 filter drop-shadow-[0_0_20px_rgba(244,114,182,0.6)]"
            >
              <Castle className="w-48 h-48 fill-current opacity-80" />
            </motion.div>
          )}

          {parkState.wheel && (
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.5 }} 
              animate={{ y: 0, opacity: 1, scale: 1 }} 
              className="absolute bottom-[80px] left-1/2 -translate-x-1/2 ml-48 text-cyan-400 filter drop-shadow-[0_0_20px_rgba(34,211,238,0.6)] origin-center"
            >
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                <FerrisWheel className="w-56 h-56 fill-current opacity-80" />
              </motion.div>
            </motion.div>
          )}

          {parkState.trees && (
             <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="absolute bottom-[60px] left-1/2 -translate-x-1/2 w-[700px] flex justify-between px-10 pointer-events-none"
             >
                <Trees className="w-32 h-32 text-green-400 drop-shadow-lg" />
                <Trees className="w-24 h-24 text-emerald-400 drop-shadow-lg transform scale-x-[-1]" />
             </motion.div>
          )}

          {parkState.fireworks && (
            <div className="absolute top-20 inset-x-0 bottom-1/2 pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={`fw-${i}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.5, 2], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                  className="absolute"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${10 + Math.random() * 40}%`,
                  }}
                >
                  <Sparkles className={`w-16 h-16 ${['text-yellow-300', 'text-pink-400', 'text-cyan-300'][i%3]} animate-spin-slow`} />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Dock */}
      <div className="absolute bottom-8 z-30 bg-white/10 backdrop-blur-xl p-4 rounded-3xl border border-white/20 shadow-2xl flex gap-4">
        {[
          { id: 'castle', icon: Castle, label: 'Castle' },
          { id: 'wheel', icon: FerrisWheel, label: 'Ride' },
          { id: 'trees', icon: Trees, label: 'Nature' },
          { id: 'fireworks', icon: Sparkles, label: 'FX' },
        ].map(btn => (
          <button
            key={btn.id}
            onClick={() => toggleFeature(btn.id)}
            disabled={parkState[btn.id]}
            onMouseEnter={sounds.hover}
            className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center gap-2 font-bold transition-all ${
              parkState[btn.id] 
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:scale-105'
            }`}
          >
            <btn.icon className={`w-8 h-8 ${parkState[btn.id] ? 'animate-pulse' : ''}`} />
            <span className="text-sm">{btn.label}</span>
          </button>
        ))}
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isComplete && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-40 bg-indigo-900/80 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <h3 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] text-center">
              Someone gave instructions<br/>for everything you see.
            </h3>
            <p className="text-2xl text-purple-200 font-medium mb-12">Every ride, light, and sound follows a plan.</p>
            <button
              onClick={() => { sounds.magic(); onComplete(); }}
              className="px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold text-2xl flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_0_40px_rgba(236,72,153,0.5)] border-2 border-white/20"
            >
              Reveal the Secret <Sparkles className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Byte 
        text={isComplete ? "It's beautiful!" : "The island is waiting for your instructions."}
        subtext={isComplete ? "" : "Click the buttons below to build."}
        mood={isComplete ? "happy" : "neutral"}
        show={!isComplete} // Hide byte when success modal is up for cleaner view
      />
    </div>
  );
};

// --- SCENE 5: FINALE & THE BIG REVEAL ---
const Scene5Finale = () => {
  const [step, setStep] = useState(0); // 0: Reveal, 1: Final Task, 2: End
  const [brushSeq, setBrushSeq] = useState([]);
  const targetSeq = [1, 2, 3]; // 1: Paste, 2: Brush, 3: Smile

  const handleNext = () => {
    sounds.magic();
    setStep(1);
  };

  const addBrushStep = (id) => {
    if (brushSeq.length < 3) {
      sounds.click();
      setBrushSeq([...brushSeq, id]);
      
      // Auto check on 3rd click
      if (brushSeq.length === 2) {
        const fullSeq = [...brushSeq, id];
        setTimeout(() => {
          if (JSON.stringify(fullSeq) === JSON.stringify(targetSeq)) {
            sounds.success();
            setStep(2);
          } else {
            sounds.error();
            setBrushSeq([]);
          }
        }, 500);
      }
    }
  };

  return (
    <div className="h-full w-full bg-black text-white relative overflow-hidden flex items-center justify-center">
      
      {/* Dynamic Starfield Background */}
      <div className="absolute inset-0">
         {[...Array(100)].map((_, i) => (
           <div 
             key={i} 
             className="absolute bg-white rounded-full animate-pulse"
             style={{
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
               width: `${Math.random() * 3}px`,
               height: `${Math.random() * 3}px`,
               animationDelay: `${Math.random() * 2}s`,
               opacity: Math.random() * 0.8
             }}
           />
         ))}
      </div>

      {step === 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="z-10 text-center px-4 max-w-4xl"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-4xl md:text-5xl font-medium text-slate-300 mb-8"
          >
            You arranged ingredients...
          </motion.h2>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 2, duration: 1 }}
            className="text-4xl md:text-5xl font-medium text-slate-300 mb-12"
          >
            You guided a delivery...
          </motion.h2>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 3.5, duration: 1 }}
            className="text-4xl md:text-5xl font-medium text-slate-300 mb-16"
          >
            You built a world...
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 5.5, type: "spring", bounce: 0.4 }}
          >
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 pb-2">
              You were Coding.
            </h1>
            <p className="text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Coding is simply <strong className="text-white">giving clear instructions</strong> that create actions.
            </p>

            <button
              onClick={handleNext}
              className="px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            >
              One Final Task
            </button>
          </motion.div>
        </motion.div>
      )}

      {step === 1 && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="z-10 flex flex-col items-center bg-slate-900/80 backdrop-blur-xl p-12 rounded-3xl border border-white/10 shadow-2xl max-w-2xl w-full"
        >
          <h2 className="text-3xl font-bold mb-4">Teach Byte one last thing.</h2>
          <p className="text-slate-400 mb-8 text-center">How do you brush teeth? Order matters.</p>

          <div className="w-full flex justify-center gap-4 mb-12 h-20">
             {[...Array(3)].map((_, i) => (
                <div key={i} className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-600 flex items-center justify-center text-3xl">
                   {brushSeq[i] === 1 && "🧴"}
                   {brushSeq[i] === 2 && "🪥"}
                   {brushSeq[i] === 3 && "😁"}
                </div>
             ))}
          </div>

          <div className="flex gap-4">
             <button onClick={() => addBrushStep(2)} className="w-24 h-24 bg-slate-800 rounded-2xl border border-slate-600 hover:bg-slate-700 text-4xl shadow-lg transition-transform hover:-translate-y-1">🪥</button>
             <button onClick={() => addBrushStep(3)} className="w-24 h-24 bg-slate-800 rounded-2xl border border-slate-600 hover:bg-slate-700 text-4xl shadow-lg transition-transform hover:-translate-y-1">😁</button>
             <button onClick={() => addBrushStep(1)} className="w-24 h-24 bg-slate-800 rounded-2xl border border-slate-600 hover:bg-slate-700 text-4xl shadow-lg transition-transform hover:-translate-y-1">🧴</button>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="z-10 flex flex-col items-center max-w-3xl text-center px-4"
        >
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
            className="w-32 h-32 bg-gradient-to-tr from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(52,211,153,0.5)]"
          >
            <Star className="w-16 h-16 text-white" />
          </motion.div>
          <h2 className="text-5xl font-extrabold mb-8 leading-tight">
            You've unlocked the secret language of the modern world.
          </h2>
          <p className="text-xl text-slate-300 leading-relaxed mb-6">
            Everything around you—phones, video games, smart TVs, even elevators—follows instructions created by people.
          </p>
          <p className="text-2xl font-bold text-white mb-12">
            Those instructions are called <span className="text-blue-400">code</span>.<br/>
            And the people who create them are <span className="text-purple-400">programmers</span>.
          </p>

          <button
             onClick={() => window.location.reload()}
             className="px-8 py-4 bg-slate-800 text-white rounded-full font-bold hover:bg-slate-700 transition-colors border border-slate-600"
           >
             Start Over
           </button>
        </motion.div>
      )}

      <Byte 
        show={step === 1}
        text="I want to learn how to brush my teeth!"
        subtext="Give me the instructions in the right order."
        mood="happy"
      />
    </div>
  );
};


// --- MAIN APP CONTAINER ---
export default function CodingLesson({ isActive = true }: { isActive?: boolean }) {
  const [currentScene, setCurrentScene] = useState(0);

  const nextScene = useCallback(() => {
    setCurrentScene(prev => prev + 1);
  }, []);

  const scenes = [
    <SceneIntro key="0" onComplete={nextScene} />,
    <Scene1 key="1" onComplete={nextScene} />,
    <Scene2 key="2" onComplete={nextScene} />,
    <Scene3 key="3" onComplete={nextScene} />,
    <Scene4 key="4" onComplete={nextScene} />,
    <Scene5Finale key="5" />
  ];

  // Prevent scroll globally
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black font-sans selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full h-full"
        >
          {scenes[currentScene]}
        </motion.div>
      </AnimatePresence>

      {/* Global Progress Indicator */}
      {currentScene > 0 && currentScene < 5 && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div 
              key={step} 
              className={`w-12 h-2 rounded-full transition-all duration-500 ${
                step < currentScene ? 'bg-white/80 shadow-[0_0_10px_white]' : 
                step === currentScene ? 'bg-white/40 animate-pulse' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}