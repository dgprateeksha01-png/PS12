import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { markEpisodeCompleted } from "../../utils/progress";

// --- Visual Backgrounds ---

function StarrySky({ dense = false }: { dense?: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: dense ? 80 : 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: `${1 + (i % 3)}px`, height: `${1 + (i % 3)}px`,
            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.1, 1, 0.1] }}
          transition={{ duration: 2 + (i % 4), delay: Math.random() * 2, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

function Fireflies() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-yellow-200"
          style={{
            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
            boxShadow: "0 0 10px rgba(253,224,71,0.8)"
          }}
          animate={{ x: [0, (i % 2 ? 20 : -20), 0], y: [0, -30, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 4 + (i % 3), delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function FloatingLanterns() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-6 rounded-sm bg-orange-300"
          style={{
            left: `${Math.random() * 100}%`, bottom: `-10%`,
            boxShadow: "0 0 20px rgba(251,146,60,0.8), inset 0 -5px 10px rgba(234,88,12,0.8)"
          }}
          animate={{ y: ["0vh", "-110vh"], x: [0, Math.random() * 40 - 20, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: 10 + Math.random() * 5, delay: i * 1.5, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

function FloatingHearts() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-pink-300/60 text-2xl"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -50], x: [0, Math.random() * 30 - 15], opacity: [0, 0.8, 0], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 4 + Math.random() * 3, delay: Math.random() * 2, repeat: Infinity }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}

function ShootingStar() {
  return (
    <motion.div
      className="absolute w-32 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none"
      style={{ top: "20%", left: "-20%", rotate: "25deg" }}
      animate={{ x: ["0vw", "120vw"], y: ["0vh", "30vh"], opacity: [0, 1, 0] }}
      transition={{ duration: 1.5, delay: 2, repeat: Infinity, repeatDelay: 12 }}
    />
  );
}

function Clouds() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
      <motion.div className="absolute top-[10%] left-[-20%] w-96 h-32 bg-white/20 blur-3xl rounded-full" animate={{ x: ["0vw", "120vw"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute top-[30%] left-[-40%] w-[500px] h-40 bg-white/10 blur-3xl rounded-full" animate={{ x: ["0vw", "140vw"] }} transition={{ duration: 60, delay: 10, repeat: Infinity, ease: "linear" }} />
    </div>
  );
}

// --- Main Component ---

export default function HappyBirthday() {
  const navigate = useNavigate();
  const [scene, setScene] = useState(1);
  const [step, setStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.warn("Audio autoplay blocked", e));
    }
  }, []);

  // Sequence timings for scenes
  useEffect(() => {
    setStep(0);
    let timers: ReturnType<typeof setTimeout>[] = [];
    const advance = () => setScene((s) => (s < 13 ? s + 1 : s));

    if (scene === 1) {
      timers = [
        setTimeout(() => setStep(1), 2000),
        setTimeout(() => setStep(2), 6000),
        setTimeout(() => setStep(3), 10000),
        setTimeout(() => setStep(4), 16000), // Sunrise transition
        setTimeout(advance, 22000),
      ];
    } else if (scene === 2) {
      timers = [
        setTimeout(() => setStep(1), 1000), // 3
        setTimeout(() => setStep(2), 2000), // 2
        setTimeout(() => setStep(3), 3000), // 1
        setTimeout(() => {
          setStep(4);
          confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ["#fbcfe8", "#c084fc", "#fde047"] });
        }, 4000), // Boom
        setTimeout(advance, 10000),
      ];
    } else if (scene === 3) {
      const wishDelays = [1000, 3000, 5000, 7000, 9000, 11000, 13000, 16000, 19000];
      wishDelays.forEach((delay, i) => timers.push(setTimeout(() => setStep(i + 1), delay)));
      timers.push(setTimeout(advance, 26000));
    } else if (scene === 4) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 5000),
        setTimeout(() => setStep(3), 9000),
        setTimeout(() => setStep(4), 14000), // Stars form heart
        setTimeout(advance, 22000),
      ];
    } else if (scene === 5) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 4000),
        setTimeout(() => setStep(3), 8000),
        setTimeout(advance, 15000),
      ];
    } else if (scene === 6) {
      const prayDelays = [1000, 3000, 5000, 7000, 9000, 11000, 13000, 16000, 19000];
      prayDelays.forEach((delay, i) => timers.push(setTimeout(() => setStep(i + 1), delay)));
      timers.push(setTimeout(advance, 26000));
    } else if (scene === 7) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 4000),
        setTimeout(() => setStep(3), 8000),
        setTimeout(advance, 15000),
      ];
    } else if (scene === 8) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 7000),
        setTimeout(advance, 14000),
      ];
    } else if (scene === 9) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 4000),
        setTimeout(() => setStep(3), 15000),
        setTimeout(() => setStep(4), 19000),
        setTimeout(advance, 27000),
      ];
    } else if (scene === 10) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 9000),
        setTimeout(advance, 16000),
      ];
    } else if (scene === 11) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(() => setStep(2), 5000),
        setTimeout(() => setStep(3), 12000),
        setTimeout(() => setStep(4), 19000),
        setTimeout(advance, 28000),
      ];
    } else if (scene === 12) {
      timers = [
        setTimeout(() => setStep(1), 1000),
        setTimeout(advance, 12000),
      ];
    } else if (scene === 13) {
      markEpisodeCompleted(6);
      timers = [
        setTimeout(() => setStep(1), 2000),
        setTimeout(() => setStep(2), 8000),
        setTimeout(() => setStep(3), 14000), // END
      ];
    }

    return () => timers.forEach(clearTimeout);
  }, [scene]);

  const nextScene = () => {
    if (scene < 13) setScene(scene + 1);
    else navigate("/"); // Done
  };

  const currentBg = () => {
    switch (scene) {
      case 1: return step >= 4 ? "linear-gradient(to top, #fbbf24, #f87171, #4c1d95)" : "linear-gradient(to bottom, #000000, #0a0a0a)";
      case 2: return "linear-gradient(to bottom, #1e1b4b, #3b0764)";
      case 3: return "linear-gradient(to bottom, #fbcfe8, #e9d5ff, #fed7aa)";
      case 4: return "linear-gradient(to bottom, #0f172a, #000000)";
      case 5: return "linear-gradient(to bottom, #172554, #020617)";
      case 6: return "linear-gradient(to bottom, #fef08a, #fdba74, #f472b6)";
      case 7: return "linear-gradient(to bottom, #fcd34d, #f97316)";
      case 8: return "linear-gradient(to bottom, #082f49, #020617)";
      case 9: return "linear-gradient(to bottom, #1e1b4b, #000000)";
      case 10: return "linear-gradient(to bottom, #fda4af, #d8b4fe, #818cf8)";
      case 11: return "linear-gradient(to bottom, #000000, #020617)";
      case 12: return "#000000";
      case 13: return "linear-gradient(to bottom, #020617, #000000)";
      default: return "#000000";
    }
  };

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden text-center flex flex-col justify-center items-center cursor-pointer transition-colors duration-2000"
      style={{ background: currentBg() }}
      onClick={nextScene}
    >
      <audio ref={audioRef} src="/episode7_bgm.webm" loop />
      <AnimatePresence mode="wait">
        
        {/* --- SCENE 1: The Day --- */}
        {scene === 1 && (
          <motion.div key="s1" className="absolute inset-0 flex flex-col items-center justify-center z-10" exit={{ opacity: 0, transition: { duration: 1.5 } }}>
            <StarrySky />
            <ShootingStar />
            {step >= 1 && step < 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <h2 className="font-display text-4xl text-white uppercase tracking-widest">12 June</h2>
                <p className="font-story text-xl italic text-white/80">A very special day.</p>
                <p className="font-story text-xl italic text-white/80">Because somewhere in this world,<br/>31 years ago,<br/>someone wonderful was born.</p>
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <p className="font-story text-xl italic text-white/90">And without knowing it,</p>
                <p className="font-story text-xl italic text-white/90">he would one day<br/>become one of the most beautiful blessings<br/>of my life.</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 2: Countdown --- */}
        {scene === 2 && (
          <motion.div key="s2" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {step < 4 ? (
              <div className="font-mono text-7xl md:text-9xl text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.8)] font-bold tracking-widest flex flex-col items-center">
                <span>00</span>
                <span>00</span>
                <span>0{3 - step}</span>
              </div>
            ) : (
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center space-y-8">
                <h1 className="font-display text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                  HAPPY BIRTHDAY<br/>MUDDU ❤️
                </h1>
                <div className="relative">
                  <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full" />
                </div>
                <div className="text-6xl animate-pulse">🎂</div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 3: Wishes --- */}
        {scene === 3 && (
          <motion.div key="s3" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <FloatingHearts />
            <Clouds />
            <div className="space-y-6 text-2xl md:text-3xl font-story italic text-amber-900 drop-shadow-sm font-bold">
              {step >= 1 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you happiness ❤️</motion.p>}
              {step >= 2 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you peace ❤️</motion.p>}
              {step >= 3 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you good health ❤️</motion.p>}
              {step >= 4 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you success ❤️</motion.p>}
              {step >= 5 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you beautiful mornings ❤️</motion.p>}
              {step >= 6 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish you laughter ❤️</motion.p>}
              {step >= 7 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>I wish all your dreams come true ❤️</motion.p>}
              {step >= 8 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pt-8 text-pink-700">And above everything,</motion.p>}
              {step >= 9 && <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-pink-700">I wish life becomes kind to you ❤️</motion.p>}
            </div>
          </motion.div>
        )}

        {/* --- SCENE 4: Universe --- */}
        {scene === 4 && (
          <motion.div key="s4" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky dense />
            <motion.div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-transparent to-transparent opacity-50" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity }} />
            
            {step < 4 ? (
              <div className="space-y-6 max-w-2xl px-4 text-xl md:text-2xl font-story text-white/90 italic leading-relaxed">
                {step >= 1 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>If I cannot give you the world,<br/>then I pray the world is kind to you.</motion.p>}
                {step >= 2 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>If I cannot remove your struggles,<br/>then I pray you always find strength.</motion.p>}
                {step >= 3 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>And if I cannot walk beside you forever,<br/>then I pray life gives you<br/>every happiness you deserve.</motion.p>}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2 }}>
                <span className="text-9xl drop-shadow-[0_0_50px_rgba(236,72,153,1)]">✨💖✨</span>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 5: Silent Prayers --- */}
        {scene === 5 && (
          <motion.div key="s5" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute top-10 w-32 h-32 rounded-full bg-white/10 blur-xl drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]" />
            <FloatingLanterns />
            <Fireflies />
            
            {step >= 1 && step < 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-lg px-4 text-xl font-story italic text-blue-100">
                <p>Not every prayer I make<br/>is for myself.</p>
                <p>Some prayers<br/>carry your name.</p>
              </motion.div>
            )}
            {step >= 2 && step < 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-lg px-4 text-xl font-story italic text-blue-100 mt-8">
                <p>And maybe you don't know it,<br/>but somewhere,<br/>someone still asks God</p>
                <p>to protect you,<br/>to guide you,<br/>and to keep you happy.</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 6: Ask God --- */}
        {scene === 6 && (
          <motion.div key="s6" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-white/20 blur-3xl opacity-50 mix-blend-overlay" />
            <div className="space-y-5 text-xl md:text-2xl font-story font-bold italic text-amber-950 drop-shadow-md">
              {step >= 1 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray for your health.</motion.p>}
              {step >= 2 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray for your peace.</motion.p>}
              {step >= 3 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray for your happiness.</motion.p>}
              {step >= 4 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray for your dreams.</motion.p>}
              {step >= 5 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray that your burdens become lighter.</motion.p>}
              {step >= 6 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray that your smile never fades.</motion.p>}
              {step >= 7 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>I pray that you never feel alone.</motion.p>}
              {step >= 8 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-6 text-pink-800">And above all,</motion.p>}
              {step >= 9 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-pink-800">I pray that life becomes gentle with you.</motion.p>}
            </div>
          </motion.div>
        )}

        {/* --- SCENE 7: Thank You --- */}
        {scene === 7 && (
          <motion.div key="s7" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Clouds />
            {step >= 1 && step < 3 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-lg px-4 text-2xl font-story italic text-amber-900 font-bold">
                <p>Maybe life doesn't always happen<br/>the way we dream.</p>
                <p>Maybe fate writes stories<br/>different from what we imagined.</p>
              </motion.div>
            )}
            {step >= 2 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-lg px-4 text-3xl font-story italic text-orange-950 font-extrabold mt-12">
                <p>But one thing remains unchanged.</p>
                <p>I am grateful<br/>that someone like you<br/>exists.</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 8: No Regrets --- */}
        {scene === 8 && (
          <motion.div key="s8" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky />
            <Fireflies />
            {step >= 1 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-xl px-4 text-xl md:text-2xl font-story italic text-blue-100 leading-relaxed">
                <p>If I had to live this life again,<br/>I would still choose the memories.</p>
                <p>I would still choose the laughs.</p>
                <p>I would still choose the late-night calls.</p>
                <p>And I would still choose you.</p>
                {step >= 2 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-pink-300 font-bold mt-8">
                    Because loving you<br/>was never something<br/>I could regret.
                  </motion.p>
                )}
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 9: Birthday Prayer --- */}
        {scene === 9 && (
          <motion.div key="s9" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky dense />
            <div className="absolute bottom-10 flex gap-4 items-end opacity-90">
            </div>
            
            {step >= 1 && step < 4 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-[20%] space-y-4 text-xl md:text-2xl font-story italic text-white/90 drop-shadow-md">
                <p>On your birthday,<br/>I don't ask life for anything.</p>
                <p>I simply pray...</p>
                {step >= 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 space-y-2 text-pink-200">
                    <p>May you heal.</p>
                    <p>May you smile.</p>
                    <p>May you succeed.</p>
                    <p>May your responsibilities become lighter.</p>
                    <p>May your worries become smaller.</p>
                    <p>May your dreams become reality.</p>
                    <p>May your heart stay kind.</p>
                    <p>May happiness always find its way to you.</p>
                  </motion.div>
                )}
                {step >= 3 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-yellow-200 font-bold">
                    <p>And may God bless you<br/>with a beautiful life.</p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 10: Thank You 2 --- */}
        {scene === 10 && (
          <motion.div key="s10" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Fireflies />
            {step >= 1 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-lg px-4 text-2xl font-story italic text-pink-950 font-bold drop-shadow-sm">
                <p>Thank you<br/>for every memory.<br/>Every laugh.<br/>Every fight.<br/>Every hug.<br/>Every call.<br/>Every smile.<br/>And every piece of love.</p>
                {step >= 2 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl text-purple-950 mt-12">
                    Thank you<br/>for existing.
                  </motion.p>
                )}
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 11: Final Message --- */}
        {scene === 11 && (
          <motion.div key="s11" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky dense />
            <div className="absolute top-10 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
            
            <div className="space-y-12 max-w-2xl px-4 text-xl md:text-2xl font-story italic text-white/90">
              {step >= 1 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl font-display uppercase tracking-widest text-pink-300 not-italic">
                  Happy Birthday,<br/>My Bangara ❤️
                </motion.p>
              )}
              {step >= 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p>No matter where life takes us,<br/>a part of me<br/>will always thank God<br/>for letting our paths cross.</p>
                  <p className="mt-4">Because meeting you<br/>was one of the most beautiful blessings<br/>of my life.</p>
                </motion.div>
              )}
              {step >= 3 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Some people become memories.<br/>Some become stories.<br/>And some quietly become<br/>a part of your soul.
                </motion.p>
              )}
              {step >= 4 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl text-pink-200 mt-12">
                  And no matter where life takes us,<br/>I will always pray<br/>for your happiness.
                </motion.p>
              )}
            </div>
          </motion.div>
        )}

        {/* --- SCENE 12: Credits --- */}
        {scene === 12 && (
          <motion.div key="s12" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky />
            {step >= 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 text-white/80 uppercase tracking-[0.3em] text-sm md:text-base">
                <h1 className="font-display text-4xl md:text-6xl text-sam-red mb-2">SAMFLIX</h1>
                <p>THE BIRTHDAY SEASON</p>
                
                <div className="mt-12">
                  <p className="text-xs text-white/50 mb-2">Starring</p>
                  <p className="text-xl font-bold text-white">Sameer ❤️</p>
                </div>
                
                <div className="mt-12 normal-case tracking-normal font-story italic text-xl">
                  <p>Created with endless love,</p>
                  <p>beautiful memories,</p>
                  <p>silent prayers,</p>
                  <p>and gratitude</p>
                </div>
                
                <div className="mt-8">
                  <p className="text-xs text-white/50 uppercase tracking-[0.3em] mb-2">By</p>
                  <p className="text-2xl font-story text-pink-400 font-bold capitalize tracking-normal">Your Meows ❤️</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* --- SCENE 13: Last Scene --- */}
        {scene === 13 && (
          <motion.div key="s13" className="absolute inset-0 flex flex-col items-center justify-center z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <StarrySky />
            <ShootingStar />
            
            <div className="absolute bottom-20 flex justify-between w-full max-w-sm px-8 opacity-80">
            </div>

            {step >= 1 && step < 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 font-story text-2xl italic text-white/90 drop-shadow-md">
                <p>Some people come into our lives<br/>and quietly change everything.</p>
                {step >= 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p>Thank you, Sameer.</p>
                    <p className="text-3xl text-pink-300 font-bold mt-4">And Happy Birthday, Kandha ❤️</p>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step >= 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="absolute inset-0 bg-black flex flex-col items-center justify-center z-50">
                <p className="font-mono text-xl tracking-[0.5em] text-white/60">END OF SEASON 1</p>
                <p className="text-4xl text-white/40 mt-6">∞</p>
                
                <button
                  onClick={(e) => { e.stopPropagation(); navigate("/"); }}
                  className="mt-16 px-6 py-2 border border-white/20 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all text-xs tracking-widest uppercase"
                >
                  Return Home
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

      </AnimatePresence>
      
      {/* Progress indicator */}
      {scene < 13 && (
        <div className="absolute bottom-6 flex gap-2 z-50">
          {Array.from({ length: 13 }).map((_, i) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i + 1 === scene ? "bg-white" : i + 1 < scene ? "bg-white/50" : "bg-white/10"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
