import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { 
  Play, Sparkles, Hand, ArrowUpCircle, 
  RefreshCw, Smile, Moon, TreePine, Waves, 
  Home, Castle, Cloud, Cat, Cpu, ArrowUp, ArrowDown, Check,
  Trophy, Code, ChevronRight, Zap
} from 'lucide-react';

// --- AUDIO SYSTEM (Web Audio API Synthesizer) ---
// Self-contained sound engine for AAA feedback
const createAudioContext = () => new (window.AudioContext || (window as any).webkitAudioContext)();
let audioCtx = null;

const playSound = (type) => {
  try {
    if (!audioCtx) audioCtx = createAudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    switch (type) {
      case 'click':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
        gainNode.gain.setValueAtTime(0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      case 'success':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.1); // C#
        osc.frequency.setValueAtTime(659.25, now + 0.2); // E
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
        break;
      case 'cut':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.2);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      case 'victory':
        osc.type = 'square';
        [440, 554, 659, 880].forEach((freq, i) => {
          setTimeout(() => {
            if(!audioCtx) return;
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.connect(g);
            g.connect(audioCtx.destination);
            o.type = 'triangle';
            o.frequency.value = freq;
            g.gain.setValueAtTime(0.2, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
            o.start();
            o.stop(audioCtx.currentTime + 0.5);
          }, i * 150);
        });
        break;
    }
  } catch (e) {
    console.log("Audio play failed:", e);
  }
};

// --- REUSABLE COMPONENTS ---

const CinematicButton = ({ children, onClick, icon: Icon, color = 'blue', active = false, disabled = false }) => {
  const colors = {
    blue: 'from-blue-500 to-cyan-400 shadow-blue-500/50',
    green: 'from-emerald-500 to-green-400 shadow-green-500/50',
    purple: 'from-purple-500 to-pink-500 shadow-purple-500/50',
    red: 'from-rose-500 to-red-500 shadow-red-500/50',
    slate: 'from-slate-700 to-slate-600 shadow-slate-500/50',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05, filter: disabled ? 'none' : 'brightness(1.2)' }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={() => {
        if(!disabled) {
          playSound('click');
          onClick();
        }
      }}
      disabled={disabled}
      className={`relative px-6 py-3 rounded-2xl font-bold text-white text-lg flex items-center gap-3 overflow-hidden transition-all duration-300
        ${disabled ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : `bg-gradient-to-r ${colors[color]} shadow-lg hover:shadow-xl`}
        ${active ? 'ring-4 ring-white' : ''}
      `}
    >
      {active && !disabled && (
        <motion.div 
          className="absolute inset-0 bg-white opacity-20"
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
      {Icon && <Icon size={24} />}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

// The Robot "Byte" Character
const Byte = ({ action = 'idle' }) => {
  const anims = {
    idle: { y: [-5, 5, -5], rotate: 0, transition: { repeat: Infinity, duration: 2, ease: "easeInOut" } },
    wave: { rotate: [0, -20, 20, -20, 20, 0], transition: { duration: 1 } },
    jump: { y: [0, -50, 0], scaleY: [1, 1.2, 0.9, 1], transition: { duration: 0.6 } },
    spin: { rotate: [0, 360], transition: { duration: 0.8, ease: "backOut" } },
    dance: { x: [-10, 10, -10, 10, 0], rotate: [-10, 10, -10, 10, 0], transition: { duration: 1 } },
    sleep: { scaleY: 0.8, opacity: 0.7, transition: { duration: 0.5 } }
  };

  const eyes = {
    idle: (
      <>
        <circle cx="35" cy="45" r="5" fill="#06b6d4" />
        <circle cx="65" cy="45" r="5" fill="#06b6d4" />
      </>
    ),
    sleep: (
      <>
        <line x1="30" y1="45" x2="40" y2="45" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
        <line x1="60" y1="45" x2="70" y2="45" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    laugh: (
      <>
        <path d="M 30 45 Q 35 35 40 45" stroke="#06b6d4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 60 45 Q 65 35 70 45" stroke="#06b6d4" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    )
  };

  let eyeState = 'idle';
  if (action === 'sleep') eyeState = 'sleep';
  if (action === 'dance' || action === 'jump') eyeState = 'laugh';

  return (
    <motion.div animate={anims[action]} className="relative w-40 h-40">
      <motion.div
        className="absolute inset-0 bg-cyan-400 rounded-full blur-3xl opacity-30"
        animate={{ opacity: action === 'sleep' ? 0.1 : [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
        {/* Antenna */}
        <line x1="50" y1="10" x2="50" y2="25" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="50" cy="10" r="4" fill="#f43f5e" className="animate-pulse" />
        {/* Head/Body */}
        <rect x="20" y="25" width="60" height="50" rx="15" fill="#1e293b" stroke="#334155" strokeWidth="4" />
        {/* Screen */}
        <rect x="25" y="30" width="50" height="35" rx="8" fill="#0f172a" />
        {/* Eyes */}
        {eyes[eyeState]}
        {/* Wheels/Legs */}
        <circle cx="35" cy="85" r="8" fill="#334155" />
        <circle cx="65" cy="85" r="8" fill="#334155" />
      </svg>
      {action === 'sleep' && (
        <motion.div 
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], y: -30, x: 10 }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-0 right-0 text-cyan-400 font-bold"
        >
          Zzz
        </motion.div>
      )}
    </motion.div>
  );
};

// --- LEVELS ---

// Level 1: One Command, One Action
const Level1 = ({ onComplete }) => {
  const [action, setAction] = useState('idle');
  const [completed, setCompleted] = useState(new Set());
  const actions = [
    { id: 'wave', label: 'Wave', icon: Hand },
    { id: 'jump', label: 'Jump', icon: ArrowUpCircle },
    { id: 'dance', label: 'Dance', icon: Zap },
    { id: 'spin', label: 'Spin', icon: RefreshCw },
    { id: 'sleep', label: 'Sleep', icon: Moon },
  ];

  const handleAction = (id) => {
    setAction(id);
    setCompleted(prev => {
      const next = new Set(prev).add(id);
      if (next.size === 5) setTimeout(() => playSound('success'), 500);
      return next;
    });
    setTimeout(() => setAction('idle'), 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-12 z-10 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
          Meet Byte
        </h1>
        <p className="text-slate-300 text-xl mt-4 max-w-lg">
          Python is just a way to tell computers what to do. Give Byte some instructions!
        </p>
      </motion.div>

      <Byte action={action} />

      <div className="flex flex-wrap justify-center gap-4 max-w-2xl">
        {actions.map(({ id, label, icon: Icon }) => (
          <CinematicButton 
            key={id} 
            icon={Icon} 
            onClick={() => handleAction(id)}
            color={completed.has(id) ? 'slate' : 'blue'}
            active={action === id}
          >
            {label}
          </CinematicButton>
        ))}
      </div>

      <AnimatePresence>
        {completed.size === 5 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-12"
          >
            <CinematicButton icon={ChevronRight} color="green" onClick={onComplete}>
              Next: Bigger Worlds
            </CinematicButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Level 2: Build Bigger Worlds
const Level2 = ({ onComplete }) => {
  const [items, setItems] = useState([]);
  const buildOptions = [
    { id: 'tree', icon: TreePine, color: 'text-emerald-400', image: '/images/tree.jpg' },
    { id: 'river', icon: Waves, color: 'text-blue-400', image: '/images/river.jpg' },
    { id: 'house', icon: Home, color: 'text-amber-400', image: '/images/house.jpg' },
    { id: 'castle', icon: Castle, color: 'text-slate-300', image: '/images/castle.jpg' },
    { id: 'cloud', icon: Cloud, color: 'text-white', image: '/images/cloud.jpg' },
    { id: 'dragon', icon: Cat, color: 'text-red-400', image: '/images/dragon.jpg' },
  ];

  const handleBuild = (item) => {
    if (items.length >= 15) return;
    setItems([...items, { ...item, uid: Math.random(), x: Math.random() * 500 - 250, y: Math.random() * 300 - 150, rot: Math.random() * 10 - 5 }]);
    if (items.length === 5) playSound('success');
  };

  return (
    <div className="flex flex-col items-center justify-between h-full w-full py-12 z-10 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center bg-slate-900/50 p-6 rounded-3xl backdrop-blur-md border border-slate-700/50"
      >
        <h2 className="text-3xl font-bold text-white mb-2">One instruction is useful...</h2>
        <p className="text-cyan-300 text-xl">Thousands can build an entire world. (Add 6 items!)</p>
      </motion.div>

      {/* Isometric/2D Stage */}
      <div className="relative w-full max-w-4xl h-96 flex items-center justify-center">
        <div className="absolute inset-0 bg-emerald-900/20 rounded-full blur-3xl transform rotate-x-60"></div>
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.div
              key={item.uid}
              initial={{ scale: 0, y: -100, opacity: 0, rotateZ: item.rot - 20 }}
              animate={{ scale: 1, y: item.y, x: item.x, opacity: 1, rotateZ: item.rot }}
              transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
              className="absolute drop-shadow-2xl group cursor-grab active:cursor-grabbing"
              style={{ zIndex: Math.floor(item.y + 500) }}
              drag
              whileDrag={{ scale: 1.1, zIndex: 1000 }}
            >
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-105 bg-slate-900">
                <img src={item.image} alt={item.id} className="w-full h-full object-cover transition-opacity duration-300 hover:opacity-90" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-8">
        {buildOptions.map(opt => (
          <CinematicButton key={opt.id} icon={opt.icon} onClick={() => handleBuild(opt)} color="purple">
            Add {opt.id}
          </CinematicButton>
        ))}
      </div>

      <AnimatePresence>
        {items.length >= 6 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-12"
          >
             <CinematicButton icon={Trophy} color="green" onClick={onComplete}>
              Discover The Superpower
            </CinematicButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Level 3: Binary Search Game (Guess a number)
const Level3 = ({ onComplete }) => {
  const [low, setLow] = useState(1);
  const [high, setHigh] = useState(10000);
  const [step, setStep] = useState(0);
  const [gameState, setGameState] = useState('intro'); // intro, playing, won
  
  const guess = Math.floor((low + high) / 2);

  const handleGuess = (direction) => {
    playSound('cut');
    setStep(s => s + 1);
    if (direction === 'higher') {
      if (guess + 1 > high) return; // Liar check
      setLow(guess + 1);
    } else {
      if (guess - 1 < low) return;
      setHigh(guess - 1);
    }
  };

  const handleCorrect = () => {
    playSound('victory');
    setGameState('won');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-8 z-10 relative">
      {gameState === 'intro' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center max-w-2xl">
          <h2 className="text-5xl font-black text-white mb-6">Think of ANY number</h2>
          <p className="text-2xl text-cyan-400 mb-12">Between 1 and 10,000.</p>
          <p className="text-slate-300 text-lg mb-8">Don't tell Byte. He will guess it using a secret Python superpower.</p>
          <CinematicButton onClick={() => setGameState('playing')} icon={Play} color="blue">
            I've got my number!
          </CinematicButton>
        </motion.div>
      )}

      {gameState === 'playing' && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full flex flex-col items-center">
          <div className="text-slate-400 mb-4 font-mono text-xl tracking-widest">
            SEARCH SPACE: {low.toLocaleString()} - {high.toLocaleString()}
          </div>
          
          <div className="w-full max-w-3xl h-8 bg-slate-800 rounded-full mb-12 overflow-hidden relative shadow-inner p-1">
            <motion.div 
              layout
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full relative"
              style={{ 
                width: `${Math.max(1, ((high - low + 1) / 10000) * 100)}%`,
                marginLeft: `${((low - 1) / 10000) * 100}%`
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </motion.div>
          </div>

          <div className="bg-slate-900/80 p-8 rounded-3xl border border-cyan-500/30 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.15)] text-center w-full max-w-lg">
            <p className="text-slate-400 mb-2 uppercase tracking-wider text-sm">Byte's Guess ({step + 1})</p>
            <motion.div 
              key={guess}
              initial={{ scale: 1.5, opacity: 0, filter: 'blur(10px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-200 mb-8 drop-shadow-lg"
            >
              {guess.toLocaleString()}
            </motion.div>

            <div className="grid grid-cols-3 gap-4">
              <CinematicButton icon={ArrowUp} onClick={() => handleGuess('higher')} color="slate">Higher</CinematicButton>
              <CinematicButton icon={Check} onClick={handleCorrect} color="green">Correct!</CinematicButton>
              <CinematicButton icon={ArrowDown} onClick={() => handleGuess('lower')} color="slate">Lower</CinematicButton>
            </div>
          </div>
        </motion.div>
      )}

      {gameState === 'won' && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center bg-slate-900/80 p-12 rounded-3xl backdrop-blur-xl border border-green-500/30">
          <Trophy size={64} className="text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
          <h2 className="text-4xl font-bold text-white mb-4">Got it in {step + 1} guesses!</h2>
          <p className="text-xl text-slate-300 mb-8">Out of 10,000 numbers? How is that possible?</p>
          <CinematicButton icon={Sparkles} onClick={onComplete} color="purple">
            See the Magic
          </CinematicButton>
        </motion.div>
      )}
    </div>
  );
};

// Level 4: The Magic (Binary vs Linear)
const Level4 = ({ onComplete }) => {
  const [raceState, setRaceState] = useState('idle'); // idle, racing, done
  const [linearPos, setLinearPos] = useState(0);
  const [binaryPos, setBinaryPos] = useState(0);

  const startRace = () => {
    setRaceState('racing');
    playSound('click');
    
    // Linear is hopelessly slow
    let l = 0;
    const lInterval = setInterval(() => {
      l += 1;
      setLinearPos(l);
      if(l >= 100) clearInterval(lInterval);
    }, 50);

    // Binary leaps
    let b = 0;
    const jumps = [50, 75, 87, 93, 96, 98, 99, 100];
    let bIdx = 0;
    const bInterval = setInterval(() => {
      if (bIdx < jumps.length) {
        setBinaryPos(jumps[bIdx]);
        playSound('cut');
        bIdx++;
      } else {
        clearInterval(bInterval);
        setRaceState('done');
        playSound('success');
      }
    }, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-12 z-10 relative">
      <div className="text-center max-w-3xl">
        <h2 className="text-4xl font-black text-white mb-4">The Secret: Binary Search</h2>
        <p className="text-xl text-cyan-300">Byte didn't check every number. He kept cutting the search space in half!</p>
      </div>

      <div className="w-full max-w-4xl bg-slate-900/50 p-8 rounded-3xl backdrop-blur-md border border-slate-700 space-y-8">
        
        {/* Linear Track */}
        <div className="relative">
          <div className="flex justify-between text-sm text-slate-400 mb-2 font-mono">
            <span>Checking One by One (Linear)</span>
            <span>Est. 10,000 steps</span>
          </div>
          <div className="w-full h-12 bg-slate-800 rounded-lg relative overflow-hidden">
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-rose-500/50 border-r-4 border-rose-400"
              animate={{ width: `${linearPos}%` }}
              transition={{ ease: "linear", duration: 0.05 }}
            />
            <motion.div 
              className="absolute top-2 h-8 w-8 bg-rose-400 rounded-full flex items-center justify-center text-xs"
              animate={{ left: `calc(${linearPos}% - 16px)` }}
            >
              🐢
            </motion.div>
          </div>
        </div>

        {/* Binary Track */}
        <div className="relative">
          <div className="flex justify-between text-sm text-cyan-400 mb-2 font-mono">
            <span>Cutting in Half (Binary Search)</span>
            <span>Max 14 steps</span>
          </div>
          <div className="w-full h-12 bg-slate-800 rounded-lg relative overflow-hidden">
            {/* Visual Cuts */}
            {[50, 75, 87.5, 93.75, 96.8, 98.4, 99.2, 100].map((cut, i) => (
              <div key={i} className="absolute top-0 bottom-0 border-l border-cyan-500/30" style={{ left: `${cut}%` }} />
            ))}
            <motion.div 
              className="absolute top-0 bottom-0 left-0 bg-cyan-500/50 border-r-4 border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              animate={{ width: `${binaryPos}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            />
            <motion.div 
              className="absolute top-2 h-8 w-8 bg-cyan-300 rounded-full flex items-center justify-center text-xs shadow-lg"
              animate={{ left: `calc(${binaryPos}% - 16px)` }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              ⚡
            </motion.div>
          </div>
        </div>
      </div>

      <div className="h-16">
        {raceState === 'idle' && (
          <CinematicButton onClick={startRace} icon={Play} color="blue">Race Them</CinematicButton>
        )}
        {raceState === 'done' && (
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}>
            <CinematicButton onClick={onComplete} icon={Code} color="green">Become the Programmer</CinematicButton>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// Level 5: The Code Editor
const Level5 = ({ onComplete }) => {
  const [ans1, setAns1] = useState(null);
  const [ans2, setAns2] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const checkSuccess = (a1, a2) => {
    if (a1 === 'low = guess + 1' && a2 === 'high = guess - 1') {
      setIsSuccess(true);
      playSound('victory');
    } else if (a1 && a2) {
      playSound('cut'); // error buzz replacement
    }
  };

  const handleAns1 = (val) => { playSound('click'); setAns1(val); checkSuccess(val, ans2); };
  const handleAns2 = (val) => { playSound('click'); setAns2(val); checkSuccess(ans1, val); };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center h-full w-full gap-8 z-10 relative max-w-6xl mx-auto px-4">
      
      {/* Editor Side */}
      <div className="flex-1 w-full bg-[#1e1e1e] rounded-xl overflow-hidden border border-slate-700 shadow-2xl font-mono text-sm sm:text-base">
        <div className="bg-[#2d2d2d] px-4 py-2 flex items-center gap-2 border-b border-slate-700">
          <div className="w-3 h-3 rounded-full bg-rose-500"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-slate-400 ml-2 text-xs">binary_search.py</span>
        </div>
        <div className="p-6 text-slate-300 leading-relaxed">
          <p><span className="text-purple-400">low</span> = <span className="text-orange-300">1</span></p>
          <p><span className="text-purple-400">high</span> = <span className="text-orange-300">10000</span></p>
          <br/>
          <p><span className="text-blue-400">while</span> <span className="text-orange-300">True</span>:</p>
          <div className="pl-6 border-l-2 border-slate-700 ml-2">
            <p className="text-slate-500 mb-2"># Find the middle</p>
            <p>guess = (low + high) // <span className="text-orange-300">2</span></p>
            <br/>
            <p><span className="text-blue-400">if</span> answer == <span className="text-green-300">"higher"</span>:</p>
            <div className="pl-6 py-2">
              <p className="text-slate-500 text-xs mb-1"># If number is higher, move the bottom up</p>
              {ans1 ? (
                <span className="text-cyan-300 cursor-pointer border-b border-cyan-500 border-dashed" onClick={() => setAns1(null)}>{ans1}</span>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => handleAns1('low = guess + 1')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-cyan-400 border border-slate-600 transition-colors">low = guess + 1</button>
                  <button onClick={() => handleAns1('high = guess - 1')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-cyan-400 border border-slate-600 transition-colors">high = guess - 1</button>
                </div>
              )}
            </div>
            
            <p><span className="text-blue-400">elif</span> answer == <span className="text-green-300">"lower"</span>:</p>
            <div className="pl-6 py-2">
              <p className="text-slate-500 text-xs mb-1"># If number is lower, move the top down</p>
              {ans2 ? (
                <span className="text-cyan-300 cursor-pointer border-b border-cyan-500 border-dashed" onClick={() => setAns2(null)}>{ans2}</span>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => handleAns2('low = guess + 1')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-cyan-400 border border-slate-600 transition-colors">low = guess + 1</button>
                  <button onClick={() => handleAns2('high = guess - 1')} className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-cyan-400 border border-slate-600 transition-colors">high = guess - 1</button>
                </div>
              )}
            </div>
            
            <p><span className="text-blue-400">else</span>:</p>
            <p className="pl-6 text-emerald-400"><span className="text-yellow-200">print</span>(<span className="text-green-300">"Found it!"</span>)</p>
            <p className="pl-6 text-blue-400">break</p>
          </div>
        </div>
      </div>

      {/* Helper Side */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {!isSuccess ? (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-slate-900/60 p-8 rounded-3xl border border-slate-700 backdrop-blur-md">
            <h3 className="text-3xl font-bold text-white mb-4">You have the power</h3>
            <p className="text-slate-300 text-lg mb-6">Fill in the blanks to complete the algorithm. Tell Python how to cut the search space!</p>
            <div className="flex justify-center mb-4">
              <Byte action="idle" />
            </div>
            {ans1 && ans2 && !isSuccess && (
               <p className="text-rose-400 animate-pulse mt-4">Oops! That doesn't seem right. Click the code to reset.</p>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-emerald-900/40 p-8 rounded-3xl border border-emerald-500/50 backdrop-blur-md shadow-[0_0_30px_rgba(16,185,129,0.3)]"
          >
             <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">Algorithm Complete!</h3>
             <p className="text-xl text-emerald-100 mb-8">You just wrote the logic for Binary Search in Python. This exact code powers databases, search engines, and AI.</p>
             <CinematicButton onClick={onComplete} icon={Zap} color="green">Activate Superpower</CinematicButton>
          </motion.div>
        )}
      </div>

    </div>
  );
};

// Level 6: The Finale
const Level6 = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    playSound('victory');
    setTimeout(() => setShowConfetti(true), 1000);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-8 z-10 relative text-center px-4">
      
      {/* Simple Self-Contained Particle Confetti System */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 100 }).map((_, i) => {
             const colors = ['bg-rose-500', 'bg-blue-500', 'bg-yellow-400', 'bg-emerald-500', 'bg-purple-500'];
             const color = colors[Math.floor(Math.random() * colors.length)];
             const left = Math.random() * 100;
             const delay = Math.random() * 2;
             return (
               <motion.div 
                  key={i}
                  className={`absolute top-[-20px] w-3 h-3 rounded-sm ${color}`}
                  style={{ left: `${left}%` }}
                  initial={{ y: 0, rotate: 0, opacity: 1 }}
                  animate={{ 
                    y: '120vh', 
                    rotate: Math.random() * 720 - 360,
                    x: (Math.random() - 0.5) * 200
                  }}
                  transition={{ duration: 3 + Math.random() * 2, delay, ease: "linear" }}
               />
             )
          })}
        </div>
      )}

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
      >
        <div className="w-32 h-32 mx-auto mb-8 relative">
           <div className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl opacity-40 animate-pulse"></div>
           <Trophy className="w-full h-full text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,1)] relative z-10" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-6 drop-shadow-2xl">
          Achievement Unlocked
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-12">
          Thinking Like a Programmer
        </h2>

        <div className="max-w-2xl mx-auto bg-slate-900/80 p-8 rounded-3xl backdrop-blur-xl border border-slate-700/50 shadow-2xl">
          <p className="text-xl text-slate-300 leading-relaxed mb-6">
            Python is a language that lets humans teach computers how to solve problems.
          </p>
          <p className="text-2xl font-semibold text-white">
            Sometimes, the smartest solution isn't doing <span className="text-rose-400 italic">more</span> work.
            It's knowing how to think <span className="text-emerald-400 underline decoration-emerald-500/50">differently</span>.
          </p>
        </div>

        <motion.div 
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p className="text-slate-500 font-mono">10,000 checks vs 14 checks.</p>
          <p className="text-slate-500 font-mono">You have the superpower now.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};


// --- MAIN APP COMPONENT ---

export default function PythonLesson({ isActive = true }: { isActive?: boolean }) {
  const [level, setLevel] = useState(1);

  // Background configurations per level
  const backgrounds = {
    1: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
    2: 'radial-gradient(circle at center, #064e3b 0%, #022c22 100%)',
    3: 'radial-gradient(circle at top, #312e81 0%, #0f172a 100%)',
    4: 'radial-gradient(circle at center, #1e1b4b 0%, #020617 100%)',
    5: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    6: 'radial-gradient(circle at top, #4c1d95 0%, #020617 100%)',
  };

  const nextLevel = useCallback(() => {
    setLevel(l => Math.min(l + 1, 6));
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden text-slate-50 selection:bg-cyan-500/30 font-sans touch-none select-none">
      
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ background: backgrounds[level] }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Global Particle/Grid overlay to make it feel like a holodeck */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
      </div>

      {/* Level Indicator */}
      <div className="absolute top-6 left-6 z-50 flex gap-2">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className={`w-3 h-3 rounded-full transition-all duration-500 ${level >= i ? 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] scale-110' : 'bg-slate-700 scale-100'}`} />
        ))}
      </div>

      {/* Main Content Area */}
      <main className="relative w-full h-full flex items-center justify-center p-6 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={level}
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, type: "spring", bounce: 0 }}
            className="w-full h-full flex items-center justify-center"
          >
            {level === 1 && <Level1 onComplete={nextLevel} />}
            {level === 2 && <Level2 onComplete={nextLevel} />}
            {level === 3 && <Level3 onComplete={nextLevel} />}
            {level === 4 && <Level4 onComplete={nextLevel} />}
            {level === 5 && <Level5 onComplete={nextLevel} />}
            {level === 6 && <Level6 />}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}