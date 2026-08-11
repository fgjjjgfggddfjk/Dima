import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot, Skull, Shield, Crosshair, Eye,
  Cpu, Radio, AlertTriangle, ChevronRight, ArrowRight,
  Play, X, Check, Users, Target, Flame, Activity, Volume2, VolumeX, Settings2, ArrowLeft,
  Zap, Biohazard, Snowflake, Droplets, Layers, Timer, Trophy, Swords
} from 'lucide-react'

type Phase = 'splash' | 'welcome' | 'lobby'

const CLASSES = [
  {
    id: 'vanguard',
    name: 'АВАНГАРД',
    code: 'RX-V1',
    icon: Shield,
    role: 'Холодная сталь • Танк',
    desc: 'Титановый корпус • 180 HP • Таран',
    color: '#8AD0FF',
    steel: 5, flesh: 3,
  },
  {
    id: 'reaper',
    name: 'ЖНЕЦ',
    code: 'RX-R7',
    icon: Crosshair,
    role: 'Стальной вихрь • Штурм',
    desc: 'Дробовик «Молот» • 120 HP',
    color: '#00FFC2',
    steel: 3, flesh: 5,
  },
  {
    id: 'spectre',
    name: 'ПРИЗРАК',
    code: 'RX-S13',
    icon: Eye,
    role: 'Ледяной расчёт • Снайпер',
    desc: 'Крио-винтовка • Маскировка',
    color: '#FF2E63',
    steel: 4, flesh: 4,
  },
]

const DIFFS = [
  { id: 'steel', label: 'СТАЛЬ', sub: 'Закалка', hint: 'Учимся резать орду' },
  { id: 'flesh', label: 'ПЛОТЬ', sub: 'Гниение', hint: 'Орда не кончается' },
  { id: 'extinction', label: 'ВЫМИРАНИЕ', sub: 'Конец', hint: 'Один шанс Земли' },
]

function ScoreBoard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] border bg-[#05080B] ${compact ? 'border-white/10' : 'border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.45)]'}`}>
      {/* hazard top */}
      <div className="h-[6px] w-full hazard opacity-90" />
      {/* scanline */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: `repeating-linear-gradient(transparent 0 2px, rgba(138,208,255,0.07) 2px 3px)` }} />
      <div className="relative p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 mono text-[9px] font-black tracking-[0.18em] text-white/40">
            <Trophy className="w-3 h-3 text-[#FFD12E]" /> ИТОГОВЫЙ СЧЁТ • ПОСЛЕДНИЙ РУБЕЖ
          </span>
          <span className="mono text-[9px] font-black px-2 py-1 rounded-full bg-[#FF2E63] text-white animate-pulse">LIVE</span>
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          {/* Robots */}
          <div className="rounded-2xl bg-gradient-to-br from-[#8AD0FF]/20 to-[#3A7BFF]/10 border border-[#8AD0FF]/25 p-3 flex flex-col items-center">
            <div className="w-8 h-8 rounded-xl bg-[#8AD0FF] flex items-center justify-center shadow">
              <Bot className="w-4 h-4 text-[#05080B]" />
            </div>
            <div className="mono text-[10px] font-black tracking-[0.16em] text-[#8AD0FF] mt-2">РОБОТЫ</div>
            <div className="mono text-[10px] text-white/30 -mt-0.5">СТАЛЬ</div>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center px-1 sm:px-2">
            <div className="flex items-baseline gap-1 sm:gap-2">
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="display text-[42px] sm:text-[52px] font-black leading-none text-[#8AD0FF] drop-shadow-[0_0_18px_rgba(138,208,255,0.5)]"
              >
                10
              </motion.span>
              <span className="display text-[28px] sm:text-[36px] font-black leading-none text-white/20">:</span>
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 16 }}
                className="display text-[42px] sm:text-[52px] font-black leading-none text-[#6BFF6B] drop-shadow-[0_0_18px_rgba(107,255,107,0.45)]"
              >
                9
              </motion.span>
            </div>
            <div className="mt-1 inline-flex items-center gap-1 mono text-[9px] font-black tracking-[0.14em] px-2 py-1 rounded-full bg-white text-[#05080B]">
              <Swords className="w-3 h-3" /> ПОБЕДА СТАЛИ
            </div>
            {!compact && (
              <div className="mono text-[10px] text-white/35 mt-1.5 text-center leading-none">
                19 волн • Сектор 7 удержан
              </div>
            )}
          </div>

          {/* Zombies */}
          <div className="rounded-2xl bg-gradient-to-br from-[#6BFF6B]/15 to-[#1a2f1a]/20 border border-[#6BFF6B]/25 p-3 flex flex-col items-center">
            <div className="w-8 h-8 rounded-xl bg-[#6BFF6B] flex items-center justify-center shadow">
              <Skull className="w-4 h-4 text-[#05080B]" />
            </div>
            <div className="mono text-[10px] font-black tracking-[0.16em] text-[#6BFF6B] mt-2">ЗОМБИ</div>
            <div className="mono text-[10px] text-white/30 -mt-0.5">ПЛОТЬ</div>
          </div>
        </div>

        {!compact && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 flex items-center justify-between">
              <span className="mono text-[10px] font-bold text-white/50">ВОЛН ОТБИТО</span>
              <span className="mono text-xs font-black text-white">19 / 19</span>
            </div>
            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 flex items-center justify-between">
              <span className="mono text-[10px] font-bold text-white/50">РАЗРЫВ</span>
              <span className="mono text-xs font-black text-[#FFD12E]">+1 СТАЛЬ</span>
            </div>
          </div>
        )}

        {compact && (
          <div className="mt-2.5 flex items-center justify-center gap-1.5 mono text-[10px] font-bold text-white/35">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8AD0FF] animate-pulse" /> СТАЛЬ ВЕДЁТ 10:9
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-[#6BFF6B]">ОРДА ДЫШИТ В СПИНУ</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('splash')
  const [name, setName] = useState('')
  const [klass, setKlass] = useState('vanguard')
  const [diff, setDiff] = useState('steel')
  const [muted, setMuted] = useState(false)
  const [showError, setShowError] = useState(false)
  const [progress, setProgress] = useState(0)
  const [countdown] = useState('00:14:33')
  const nameRef = useRef<HTMLInputElement>(null)

  const canStart = name.trim().length >= 2
  const selected = CLASSES.find(c => c.id === klass)!

  useEffect(() => {
    if (phase !== 'splash') return
    const id = setInterval(() => {
      setProgress(p => {
        if (p >= 100) return 100
        if (p < 68) return p + 6
        if (p < 88) return p + 2.4
        return p + 0.6
      })
    }, 85)
    const go = setTimeout(() => setPhase('welcome'), 2400)
    return () => { clearInterval(id); clearTimeout(go) }
  }, [phase])

  useEffect(() => {
    if (phase === 'welcome') {
      const t = setTimeout(() => nameRef.current?.focus(), 620)
      return () => clearTimeout(t)
    }
  }, [phase])

  const handleStart = () => {
    if (!canStart) {
      setShowError(true)
      nameRef.current?.focus()
      nameRef.current?.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(-3px)' },
        { transform: 'translateX(0)' },
      ], { duration: 300, easing: 'ease-out' })
      return
    }
    setPhase('lobby')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#05080B] text-white overflow-x-hidden selection:bg-[#8AD0FF]/30">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#05080B]" />
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `linear-gradient(rgba(138,208,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(138,208,255,0.6) 1px, transparent 1px)`,
          backgroundSize: '42px 42px'
        }} />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#1a1a0a]/40 via-[#1a2e1a]/15 to-transparent" />
        <div className="absolute -top-[20%] left-[10%] w-[900px] h-[700px] bg-[#3A7BFF]/10 blur-[160px] rounded-full" />
        <div className="absolute -bottom-[10%] right-[0%] w-[800px] h-[700px] bg-[#6BFF6B]/[0.07] blur-[150px] rounded-full" />
        <div className="absolute top-[25%] right-[15%] w-[400px] h-[400px] bg-[#FF2E63]/[0.06] blur-[120px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {phase === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(16px)', scale: 1.02 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[#04070A] flex flex-col"
          >
            <div className="h-[10px] w-full hazard shrink-0" />
            <div className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #8AD0FF 1px, transparent 0)`, backgroundSize: '22px 22px' }} />
              <motion.div
                initial={{ top: '8%' }}
                animate={{ top: '92%' }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-px bg-[#8AD0FF]/25"
              />
              <div className="absolute top-0 left-0 w-[45%] h-full bg-gradient-to-r from-[#3A7BFF]/10 to-transparent pointer-events-none" />
              <div className="absolute top-0 right-0 w-[45%] h-full bg-gradient-to-l from-[#6BFF6B]/10 to-transparent pointer-events-none" />

              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center gap-7 w-full max-w-[720px]"
              >
                <div className="relative">
                  <div className="absolute -inset-7 rounded-[28px] border border-[#8AD0FF]/15" />
                  <div className="absolute -inset-12 rounded-[34px] border border-[#6BFF6B]/10" />
                  <div className="w-[88px] h-[88px] rounded-[20px] bg-white flex items-center justify-center shadow-[0_0_50px_rgba(138,208,255,0.25)] relative">
                    <div className="w-[62px] h-[62px] rounded-[14px] bg-[#05080B] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#3A7BFF]/20 to-transparent" />
                      <Bot className="w-7 h-7 text-[#8AD0FF] relative" />
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#FF2E63] animate-pulse shadow-[0_0_8px_#FF2E63]" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#FFD12E] text-[#05080B] mono text-[8px] font-black tracking-widest border border-black/10">RX-VG</div>
                  </div>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }} className="absolute -inset-2 rounded-[24px] border border-transparent border-t-[#8AD0FF]/40 border-r-[#6BFF6B]/20" style={{ borderStyle: 'dashed' }} />
                </div>

                <div className="text-center w-full">
                  <p className="mono text-[10px] tracking-[0.32em] text-[#8AD0FF]/60 uppercase">Механический авангард • Загрузка</p>
                  <div className="mt-4 flex items-center justify-center gap-2 mono text-[10px] font-black tracking-[0.14em] flex-wrap">
                    <span className="px-2.5 py-1 rounded-full bg-[#8AD0FF] text-[#05080B] flex items-center gap-1"><Snowflake className="w-3 h-3" /> ХОЛОДНАЯ СТАЛЬ</span>
                    <span className="px-2 py-1 rounded-full bg-white text-[#05080B] font-black">10 : 9</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#1a2a1a] border border-[#6BFF6B]/30 text-[#6BFF6B] flex items-center gap-1"><Biohazard className="w-3 h-3" /> ГНИЮЩАЯ ПЛОТЬ</span>
                  </div>
                  <h1 className="display font-black tracking-[-0.05em] leading-[0.82] mt-5">
                    <span className="block text-[11px] tracking-[0.22em] text-white/30 font-bold">ROBOTS VS ZOMBIES</span>
                    <span className="block text-[30px] sm:text-[38px] text-white mt-1">ПОСЛЕДНЯЯ НАДЕЖДА</span>
                    <span className="block text-[14px] sm:text-[16px] font-medium tracking-wide text-white/45 mt-2 mono">Земли в битве с бесконечными ордами мертвецов</span>
                  </h1>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-[#05080B] mono text-xs font-black shadow">
                    <Trophy className="w-3.5 h-3.5 text-[#FF8A00]" /> ИТОГОВЫЙ СЧЁТ 10:9 — СТАЛЬ ВПЕРЕДИ
                  </div>
                </div>
              </motion.div>

              <div className="w-[340px] sm:w-[480px] mt-8">
                <div className="flex justify-between mono text-[10px] tracking-wide">
                  <span className="text-white/40">Калибровка авангарда...</span>
                  <span className="text-[#8AD0FF] font-black">{Math.round(progress)}%</span>
                </div>
                <div className="mt-2 h-[8px] rounded-full bg-white/10 p-[3px] overflow-hidden flex gap-[2px]">
                  <motion.div style={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-r from-[#3A7BFF] via-[#8AD0FF] to-[#6BFF6B] flex-1" />
                </div>
                <div className="mt-2 flex items-center justify-between mono text-[10px] text-white/25">
                  <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> СТАЛЬ: ГОТОВА</span>
                  <span className="inline-flex items-center gap-1.5">СЧЁТ 10:9 <span className="w-1.5 h-1.5 rounded-full bg-[#FFD12E] animate-pulse" /></span>
                </div>
              </div>

              <p className="mono text-[10px] tracking-[0.16em] uppercase text-white/20 mt-8 text-center max-w-[520px] leading-relaxed">
                Холодная сталь против гниющей плоти — механический авангард на рубеже
              </p>
            </div>
            <div className="h-[10px] w-full hazard shrink-0" />
          </motion.div>
        )}

        {phase === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12, filter: 'blur(12px)' }}
            transition={{ duration: 0.55 }}
            className="min-h-screen flex flex-col"
          >
            <div className="h-[8px] w-full hazard" />
            <header className="sticky top-0 z-20 backdrop-blur-xl bg-[#05080B]/70 border-b border-white/10">
              <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow">
                    <div className="w-7 h-7 rounded-lg bg-[#05080B] flex items-center justify-center">
                      <Bot className="w-4 h-4 text-[#8AD0FF]" />
                    </div>
                  </div>
                  <div className="hidden sm:block leading-none">
                    <div className="display text-[13px] font-black tracking-widest">R.V.Z.</div>
                    <div className="mono text-[9px] tracking-[0.18em] text-white/40 uppercase">Холодная сталь × Гниющая плоть</div>
                  </div>
                  <span className="hidden lg:inline-flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-white text-[#05080B] mono text-[11px] font-black">
                    <Trophy className="w-3 h-3" /> 10 : 9
                  </span>
                  <span className="hidden xl:inline-flex items-center gap-1.5 ml-1 px-2.5 py-1 rounded-full bg-[#8AD0FF] text-[#05080B] mono text-[10px] font-black">
                    <Layers className="w-3 h-3" /> ЗАДАНИЕ 1
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-[#0B1218] border border-white/10">
                    <span className="w-6 h-6 rounded-full bg-[#8AD0FF] flex items-center justify-center"><Snowflake className="w-3 h-3 text-[#05080B]" /></span>
                    <span className="mono text-[11px] font-black">-18°C</span>
                    <span className="w-px h-4 bg-white/10 mx-1" />
                    <Biohazard className="w-3.5 h-3.5 text-[#6BFF6B]" />
                    <span className="mono text-[11px] font-bold text-[#6BFF6B]">BIO 87%</span>
                  </div>
                  <button onClick={() => setMuted(v => !v)} className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15 transition">
                    {muted ? <VolumeX className="w-4 h-4 text-white/70" /> : <Volume2 className="w-4 h-4 text-white/70" />}
                  </button>
                  <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 mono text-[10px] font-black tracking-wide">
                    <Timer className="w-3.5 h-3.5 text-[#FFD12E]" /> {countdown}
                  </div>
                  <button onClick={handleStart} className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#05080B] mono text-xs font-black hover:bg-white/90 transition">
                    ПРОПУСТИТЬ <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </header>

            <div className="flex-1 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-6 grid lg:grid-cols-[1.18fr_0.82fr] gap-5 lg:gap-6 items-start">
              {/* LEFT HERO */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.6 }}
                className="relative rounded-[28px] overflow-hidden border border-white/10 bg-[#0A1218] min-h-[680px] lg:min-h-[790px] flex flex-col"
              >
                <div className="absolute inset-0">
                  <img src="/images/rvz-avant.jpg" alt="Механический авангард" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05080B] via-[#05080B]/45 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#05080B]/70 via-transparent to-[#0a0f0a]/40" />
                  <div className="absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#3A7BFF]/15 to-transparent mix-blend-overlay" />
                  <div className="absolute inset-y-0 right-0 w-[44%] bg-gradient-to-l from-[#6BFF6B]/10 to-transparent mix-blend-overlay" />
                  <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{ background: `repeating-linear-gradient(transparent 0 2px, rgba(138,208,255,0.05) 2px 3px)` }} />
                  <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.6)]" />
                </div>

                <div className="relative p-5 sm:p-6 flex items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1218]/70 backdrop-blur border border-[#8AD0FF]/30 text-[#8AD0FF] mono text-[10px] font-black tracking-widest">
                      <Snowflake className="w-3 h-3" /> СТАЛЬ: -18°C • ГОТОВ
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0f1a0f]/70 backdrop-blur border border-[#6BFF6B]/30 text-[#6BFF6B] mono text-[10px] font-black tracking-widest">
                      <Biohazard className="w-3 h-3" /> ПЛОТЬ: 87% • ОРДА ∞
                    </span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFD12E] text-[#05080B] mono text-[10px] font-black shadow">
                    <Cpu className="w-3 h-3" /> АВАНГАРД RX
                  </span>
                </div>

                <div className="relative px-5 sm:px-7 mt-1">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-[#8AD0FF]" />
                    <span className="mono text-[10px] font-black tracking-[0.22em] text-[#8AD0FF]">ЭКРАН ПРИВЕТСТВИЯ</span>
                    <span className="w-8 h-[2px] bg-[#6BFF6B]/60" />
                    <span className="mono text-[10px] font-black tracking-[0.16em] text-[#6BFF6B]/70">ОРДА ∞</span>
                  </div>

                  <div className="mt-4 display font-black leading-[0.78] tracking-[-0.06em]">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-[42px] sm:text-[58px] lg:text-[62px] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)]">ХОЛОДНАЯ</span>
                      <span className="mono text-[10px] font-black tracking-[0.18em] px-2 py-1 rounded bg-[#8AD0FF] text-[#05080B] translate-y-[-10px]">СТАЛЬ</span>
                    </div>
                    <div className="flex items-center gap-3 my-1">
                      <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/20 hidden sm:block" />
                      <span className="w-10 h-10 rounded-full bg-white text-[#05080B] flex items-center justify-center text-[14px] font-black mono shadow-[0_8px_24px_rgba(255,255,255,0.2)]">VS</span>
                      <span className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[#6BFF6B]/30 hidden sm:block" />
                      <span className="mono text-[10px] font-black tracking-widest text-white/40 hidden sm:inline">ПРОТИВ</span>
                    </div>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-[42px] sm:text-[58px] lg:text-[62px] text-transparent bg-clip-text bg-gradient-to-r from-[#6BFF6B] via-[#a8ff8a] to-[#8AD0FF]">ГНИЮЩЕЙ</span>
                      <span className="mono text-[10px] font-black tracking-[0.18em] px-2 py-1 rounded bg-[#0f1a0f] border border-[#6BFF6B]/30 text-[#6BFF6B] translate-y-[-10px]">ПЛОТИ</span>
                    </div>
                    <div className="text-[42px] sm:text-[58px] lg:text-[62px] text-white/85">ПЛОТИ</div>
                  </div>

                  <div className="mt-4 max-w-[620px]">
                    <p className="text-[15px] sm:text-[16px] leading-relaxed font-semibold text-white">
                      Механический авангард — последняя надежда Земли
                    </p>
                    <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-white/65 mt-2">
                      Холодная сталь против гниющей плоти. В руинах городов поднимаются бесконечные орды мертвецов — и только отряд RX держит рубеж. Выбери платформу, назови позывной и вступи в битву, где каждый выстрел отодвигает конец света.
                    </p>
                    <p className="mono text-[11px] leading-relaxed text-white/35 mt-3 border-l-2 border-[#8AD0FF]/40 pl-3">
                      «Бесконечные орды не знают усталости. Сталь не знает страха.» — протокол Авангарда §7
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#05080B] mono text-[11px] font-black"><Target className="w-3.5 h-3.5" /> PVE • КООП ДО 4</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur border border-white/15 mono text-[11px] font-bold text-white/80"><Users className="w-3.5 h-3.5 text-[#8AD0FF]" /> 40 000+ В СТРОЮ</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD12E] text-[#05080B] mono text-[11px] font-black"><Trophy className="w-3.5 h-3.5" /> СЧЁТ 10:9</span>
                  </div>
                </div>

                {/* SCOREBOARD - main addition for 10:9 */}
                <div className="relative mt-5 px-5 sm:px-7">
                  <ScoreBoard />
                </div>

                <div className="relative mt-auto px-5 sm:px-7 pb-5 pt-5">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl bg-[#0B1218]/70 backdrop-blur border border-[#8AD0FF]/20 p-3">
                      <div className="w-8 h-8 rounded-xl bg-[#8AD0FF] flex items-center justify-center"><Snowflake className="w-4 h-4 text-[#05080B]" /></div>
                      <div className="mono text-[11px] font-black tracking-wide text-[#8AD0FF] mt-2">СТАЛЬ 100%</div>
                      <div className="mono text-[10px] text-white/40 leading-none">Целостность корпуса</div>
                    </div>
                    <div className="rounded-2xl bg-black/55 backdrop-blur border border-white/10 p-3 text-center">
                      <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center mx-auto"><Activity className="w-4 h-4 text-[#05080B]" /></div>
                      <div className="mono text-[13px] font-black mt-2">СЕКТОР 7</div>
                      <div className="mono text-[10px] text-white/40">Удержан 10:9</div>
                      <div className="mono text-[9px] font-black tracking-widest text-emerald-400 mt-1">● ONLINE</div>
                    </div>
                    <div className="rounded-2xl bg-[#0f1a0f]/70 backdrop-blur border border-[#6BFF6B]/20 p-3">
                      <div className="w-8 h-8 rounded-xl bg-[#6BFF6B] flex items-center justify-center"><Biohazard className="w-4 h-4 text-[#05080B]" /></div>
                      <div className="mono text-[11px] font-black tracking-wide text-[#6BFF6B] mt-2">ПЛОТЬ ∞</div>
                      <div className="mono text-[10px] text-white/40 leading-none">Орда 9 — близко</div>
                    </div>
                  </div>
                  <div className="mt-3 hidden sm:flex items-center gap-2 rounded-xl bg-[#05080B]/70 backdrop-blur border border-white/10 px-3 py-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#FFD12E] shrink-0" />
                    <span className="mono text-[11px] font-bold text-white/70 flex-1">ИТОГ 10:9 — СТАЛЬ ВПЕРЕДИ НА ОДНУ ВОЛНУ. СЛЕДУЮЩАЯ АТАКА РЕШИТ ВСЁ</span>
                    <span className="mono text-[10px] font-black px-2 py-1 rounded-full bg-[#FF2E63] text-white animate-pulse">LIVE</span>
                  </div>
                </div>

                <div className="h-[10px] w-full hazard-sm" />
              </motion.div>

              {/* RIGHT — BRIEFING */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.6 }}
                className="rounded-[28px] border border-white/10 bg-[#0A1418] overflow-hidden flex flex-col shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
              >
                <div className="h-[44px] bg-[#081018] flex items-center justify-between px-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#FF2E63] shadow-[0_0_8px_rgba(255,46,99,0.6)]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFD12E]" />
                    <span className="w-3 h-3 rounded-full bg-[#8AD0FF]" />
                    <span className="ml-3 mono text-[11px] font-black tracking-[0.16em] text-white/60">AVANT // BRIEFING</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 mono text-[10px] font-black px-2 py-1 rounded-full bg-white text-[#05080B]">10 : 9</span>
                </div>

                <div className="relative p-5 sm:p-6 space-y-5 bg-[#0A1418] scanlines">
                  <div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-1.5 h-[42px] rounded-full bg-gradient-to-b from-[#8AD0FF] to-[#6BFF6B] mt-1" />
                      <div className="flex-1">
                        <div className="mono text-[10px] tracking-[0.18em] font-black text-[#8AD0FF]">ДОБРО ПОЖАЛОВАТЬ В АВАНГАРД</div>
                        <h2 className="display text-[22px] sm:text-[24px] font-black tracking-tight leading-none mt-1">
                          {name.trim().length >= 2 ? (
                            <>БОЕЦ <span className="text-[#FFD12E]">{name.trim().split(' ')[0].toUpperCase()}</span> — В СТРОЙ!</>
                          ) : (
                            <>ВВЕДИ <span className="text-white/25">ПОЗЫВНОЙ</span></>
                          )}
                        </h2>
                        <p className="mono text-[11px] leading-relaxed text-white/45 mt-2">
                          Счёт 10:9 — сталь ведёт, но плоть не отступает. Твой позывной впишут в табло следующего рубежа.
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex mono text-[10px] font-black px-2 py-1 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">RX-LINK ✓</span>
                    </div>
                  </div>

                  {/* mini score */}
                  <div className="rounded-xl bg-[#05080B] border border-white/10 p-2.5 flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-6 rounded-full bg-[#8AD0FF] flex items-center justify-center"><Bot className="w-3 h-3 text-[#05080B]" /></span>
                      <span className="mono text-xs font-black">10</span>
                    </div>
                    <span className="mono text-white/20">—</span>
                    <span className="mono text-xs font-black text-[#6BFF6B]">9</span>
                    <span className="w-px h-4 bg-white/10 mx-1" />
                    <span className="mono text-[10px] font-bold text-white/50 flex-1">ИТОГОВЫЙ СЧЁТ • ПОБЕДА СТАЛИ С МИНИМАЛЬНЫМ ОТРЫВОМ</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>

                  <div>
                    <label className="mono text-[11px] tracking-[0.14em] font-black text-white/70 flex items-center justify-between">
                      <span>ПОЗЫВНОЙ АВАНГАРДА</span>
                      <span className="font-normal tracking-normal text-white/30 normal-case">мин. 2 символа</span>
                    </label>
                    <div className="mt-2 relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl bg-[#8AD0FF]/12 border border-[#8AD0FF]/20 flex items-center justify-center group-focus-within:bg-[#8AD0FF] transition">
                        <Radio className="w-4 h-4 text-[#8AD0FF] group-focus-within:text-[#05080B]" />
                      </div>
                      <input
                        ref={nameRef}
                        value={name}
                        onChange={(e) => { setName(e.target.value); if (showError) setShowError(false) }}
                        onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                        placeholder="напр. СТАЛЬ"
                        maxLength={18}
                        className={`w-full h-[54px] pl-[56px] pr-12 rounded-xl bg-[#081018] border text-[15px] font-black tracking-wide uppercase placeholder:text-white/20 outline-none transition
                          ${showError ? 'border-[#FF2E63] bg-[#FF2E63]/10' : 'border-white/10 focus:border-[#8AD0FF] focus:bg-black/30'}`}
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        {name && (
                          <button onClick={() => setName('')} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition">
                            <X className="w-4 h-4 text-white/60" />
                          </button>
                        )}
                        {canStart && <span className="hidden sm:flex w-8 h-8 rounded-full bg-emerald-500 items-center justify-center"><Check className="w-4 h-4 text-white" /></span>}
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <p className={`mono text-[11px] ${showError ? 'text-[#FF2E63]' : 'text-white/30'}`}>
                        {showError ? 'Нужен позывной — минимум 2 символа' : 'Стальной позывной режет эфир лучше'}
                      </p>
                      <span className="mono text-[10px] text-white/20">{name.length}/18</span>
                    </div>
                  </div>

                  <div>
                    <div className="mono text-[11px] tracking-[0.14em] font-black text-white/60 flex items-center gap-2">
                      ВЫБЕРИ КОРПУС <span className="w-px h-3 bg-white/15" /> <span className="text-[#8AD0FF]">СТАЛЬ</span> vs <span className="text-[#6BFF6B]">ПЛОТЬ</span>
                    </div>
                    <div className="mt-2.5 grid gap-2.5">
                      {CLASSES.map(c => {
                        const active = klass === c.id
                        return (
                          <button
                            key={c.id}
                            onClick={() => setKlass(c.id)}
                            className={`text-left rounded-2xl border p-3 flex items-center gap-3 transition relative overflow-hidden
                              ${active ? 'bg-white text-[#05080B] border-white shadow-[0_12px_30px_rgba(255,255,255,0.15)]' : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.07] text-white'}`}
                          >
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${active ? 'bg-[#05080B] text-white border-[#05080B]' : 'bg-white/5 border-white/10'}`}>
                              <c.icon className="w-5 h-5" style={!active ? { color: c.color } : undefined} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="display text-[13px] font-black tracking-wide">{c.name}</span>
                                <span className={`mono text-[10px] px-1.5 py-0.5 rounded font-black ${active ? 'bg-[#8AD0FF] text-[#05080B]' : 'bg-white/10 text-white/60'}`}>{c.code}</span>
                                <span className={`mono text-[10px] ${active ? 'text-black/50' : 'text-white/35'}`}>{c.role}</span>
                              </div>
                              <div className={`mono text-[11px] ${active ? 'text-black/60' : 'text-white/40'}`}>{c.desc}</div>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className="inline-flex items-center gap-1 mono text-[9px] font-black"><Snowflake className="w-3 h-3 text-[#8AD0FF]" />{c.steel}/5</span>
                                <span className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden flex">
                                  <span className="h-full bg-[#8AD0FF]" style={{ width: `${(c.steel / 5) * 55}%` }} />
                                  <span className="h-full bg-[#6BFF6B]" style={{ width: `${(c.flesh / 5) * 45}%` }} />
                                </span>
                                <span className="inline-flex items-center gap-1 mono text-[9px] font-black"><Biohazard className="w-3 h-3 text-[#6BFF6B]" />{c.flesh}/5</span>
                              </div>
                            </div>
                            {active && <span className="w-7 h-7 rounded-full bg-[#05080B] text-white flex items-center justify-center shrink-0"><Check className="w-4 h-4" /></span>}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="mono text-[11px] tracking-[0.14em] font-black text-white/60">ИНТЕНСИВНОСТЬ ОРДЫ</div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {DIFFS.map(d => {
                        const active = diff === d.id
                        const styles =
                          d.id === 'steel' ? 'bg-[#8AD0FF] border-[#8AD0FF] text-[#05080B] shadow-[0_8px_20px_rgba(138,208,255,0.35)]' :
                            d.id === 'flesh' ? 'bg-[#6BFF6B] border-[#6BFF6B] text-[#05080B] shadow-[0_8px_20px_rgba(107,255,107,0.28)]' :
                              'bg-[#FF2E63] border-[#FF2E63] text-white shadow-[0_8px_20px_rgba(255,46,99,0.35)]'
                        return (
                          <button
                            key={d.id}
                            onClick={() => setDiff(d.id)}
                            className={`rounded-xl border p-2.5 text-center transition ${active ? styles : 'bg-white/[0.04] border-white/10 text-white/70 hover:bg-white/[0.07]'}`}
                          >
                            <div className="mono text-[11px] font-black tracking-wide leading-none">{d.label}</div>
                            <div className={`mono text-[10px] leading-none mt-1 font-bold ${active ? 'opacity-70' : 'text-white/35'}`}>{d.sub}</div>
                            <div className={`mono text-[9px] leading-none mt-1 ${active ? 'opacity-60' : 'text-white/25 hidden sm:block'}`}>{d.hint}</div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-2 bg-[#0A1418]">
                  <div className="rounded-xl bg-gradient-to-r from-[#8AD0FF]/10 via-[#8AD0FF]/5 to-[#6BFF6B]/10 border border-white/10 p-2.5 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFD12E] flex items-center justify-center shrink-0"><Trophy className="w-4 h-4 text-[#05080B]" /></div>
                    <div className="mono text-[11px] leading-snug text-white/70 flex-1">
                      <span className="font-black text-[#FFD12E]">10:9 — СТАЛЬ ВЕДЁТ</span> • первый забег даёт x2 детали для рывка к 11:9
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: canStart ? 1.015 : 1 }}
                    whileTap={{ scale: canStart ? 0.985 : 1 }}
                    onClick={handleStart}
                    className={`w-full mt-4 h-[56px] rounded-xl font-black text-[14px] tracking-wide inline-flex items-center justify-center gap-2 mono transition border
                      ${canStart
                        ? 'bg-[#8AD0FF] text-[#05080B] border-[#8AD0FF] shadow-[0_14px_30px_rgba(138,208,255,0.30)] hover:bg-[#9edcff]'
                        : 'bg-white/10 text-white/30 border-white/10'}`}
                  >
                    <Play className={`w-4 h-4 ${canStart ? 'fill-[#05080B]' : ''}`} />
                    {canStart ? 'В АВАНГАРД — ЗА 11:9' : 'ВВЕДИ ПОЗЫВНОЙ'}
                    <span className={`ml-1 w-8 h-8 rounded-full flex items-center justify-center ${canStart ? 'bg-[#05080B] text-white' : 'bg-white/10 text-white/30'}`}>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.button>

                  <div className="mt-2.5 flex items-center justify-center gap-2 mono text-[10px] text-white/25">
                    <span>[ENTER] В БОЙ</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>СТАЛЬ 10 : 9 ПЛОТЬ</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between mono text-[10px] text-white/20">
                    <span>Вступая в авангард, принимаешь протокол RX • Задание 1</span>
                    <a href="#" onClick={e => e.preventDefault()} className="underline decoration-white/20 underline-offset-4 hover:text-white/50">Протокол</a>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto w-full pb-6">
              <div className="rounded-xl bg-black/40 backdrop-blur border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 mono text-[11px] text-white/35">
                <span className="flex items-center gap-2"><Bot className="w-3.5 h-3.5 text-[#8AD0FF]" /> АВАНГАРД RX • Холодная сталь против гниющей плоти • Счёт 10:9</span>
                <span className="flex items-center gap-2"><Flame className="w-3 h-3 text-[#6BFF6B]" /> Задание 1 — экран приветствия выполнен</span>
              </div>
            </div>
            <div className="h-[8px] w-full hazard mt-auto" />
          </motion.div>
        )}

        {phase === 'lobby' && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55 }}
            className="min-h-screen flex flex-col"
          >
            <div className="h-[8px] w-full hazard" />
            <header className="sticky top-0 z-20 backdrop-blur-xl bg-[#05080B]/80 border-b border-white/10">
              <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center"><div className="w-7 h-7 rounded-lg bg-[#05080B] flex items-center justify-center"><Bot className="w-4 h-4 text-[#8AD0FF]" /></div></div>
                  <div>
                    <div className="display text-[13px] font-black tracking-widest leading-none">R.V.Z. — АВАНГАРД</div>
                    <div className="mono text-[10px] tracking-[0.14em] text-white/40 leading-none mt-1">СЧЁТ 10:9 • СЕКТОР 7</div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-[#8AD0FF] text-[#05080B] mono text-xs font-black">
                    <Trophy className="w-3 h-3" /> 10 : 9
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white/10 border border-white/10">
                    <div className="w-7 h-7 rounded-full bg-[#8AD0FF] flex items-center justify-center"><Bot className="w-3.5 h-3.5 text-[#05080B]" /></div>
                    <span className="mono text-xs font-black uppercase">{name || 'БОЕЦ'}</span>
                    <span className="mono text-[10px] px-1.5 py-0.5 rounded bg-white text-[#05080B] font-black">{selected.code}</span>
                  </div>
                  <button onClick={() => setPhase('welcome')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#05080B] mono text-xs font-black hover:bg-white/90 transition">
                    <ArrowLeft className="w-3.5 h-3.5" /> К ПРИВЕТСТВИЮ
                  </button>
                </div>
              </div>
            </header>

            <div className="flex-1 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="relative overflow-hidden rounded-[26px] border border-[#8AD0FF]/20 bg-gradient-to-br from-[#8AD0FF]/12 via-[#0A1418] to-[#0A1418] p-6 sm:p-8"
              >
                <div className="absolute -top-16 -right-16 w-[360px] h-[360px] bg-[#8AD0FF]/12 blur-[60px] rounded-full" />
                <div className="absolute inset-0 opacity-20" style={{ background: `repeating-linear-gradient(-45deg, transparent 0 14px, rgba(107,255,107,0.04) 14px 28px)` }} />
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#8AD0FF] flex items-center justify-center shadow-[0_10px_30px_rgba(138,208,255,0.35)] shrink-0">
                      <Check className="w-7 h-7 text-[#05080B]" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-2 mono text-[11px] tracking-[0.14em] font-black text-[#8AD0FF]">
                        <Zap className="w-3.5 h-3.5" /> АВАНГАРД ПРИНЯТ • СЧЁТ 10:9
                      </div>
                      <h1 className="display text-[28px] sm:text-[32px] font-black tracking-tight mt-1">
                        Сталь держит, <span className="text-[#FFD12E]">{(name || 'БОЕЦ').toUpperCase()}</span>!
                      </h1>
                      <p className="mono text-[12px] leading-relaxed text-white/60 mt-2 max-w-[640px]">
                        Итоговый счёт <span className="text-white font-black">10:9</span> — сталь впереди на одну волну. Корпус <span className="text-white font-black">{selected.name} {selected.code}</span> откалиброван. Интенсивность: <span className="text-white font-black uppercase">{DIFFS.find(d => d.id === diff)?.label}</span>. Следующий забег решает, будет ли 11:9.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="inline-flex items-center gap-1.5 mono text-xs px-3 py-1.5 rounded-full bg-white text-[#05080B] font-black"><selected.icon className="w-3.5 h-3.5" /> {selected.name} • {selected.desc}</span>
                        <span className="inline-flex items-center gap-1.5 mono text-xs px-3 py-1.5 rounded-full bg-[#8AD0FF] text-[#05080B] font-black"><Trophy className="w-3.5 h-3.5" /> 10 : 9 — ПОБЕДА СТАЛИ</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setPhase('welcome')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#05080B] mono text-sm font-black hover:bg-white/90 transition shrink-0">
                    ПОКАЗАТЬ ПРИВЕТСТВИЕ СНОВА <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* lobby score */}
              <div className="mt-6 max-w-[520px] mx-auto">
                <ScoreBoard compact />
              </div>

              <div className="grid lg:grid-cols-3 gap-5 mt-6">
                <div className="lg:col-span-2 space-y-5">
                  <div className="rounded-[22px] border border-white/10 bg-[#0A1418] p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="display text-[16px] font-black tracking-wide flex items-center gap-2"><Snowflake className="w-4 h-4 text-[#8AD0FF]" /> vs <Biohazard className="w-4 h-4 text-[#6BFF6B]" /> АРСЕНАЛ АВАНГАРДА</h3>
                      <span className="mono text-[10px] font-black px-2.5 py-1 rounded-full bg-[#8AD0FF] text-[#05080B]">3 КОРПУСА</span>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3 mt-4">
                      {CLASSES.map(c => {
                        const active = c.id === klass
                        return (
                          <div key={c.id} className={`rounded-2xl border p-4 ${active ? 'bg-white text-[#05080B] border-white shadow' : 'bg-white/[0.04] border-white/10 text-white/60'}`}>
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${active ? 'bg-[#05080B] text-white' : 'bg-white/10'}`}>
                              <c.icon className="w-5 h-5" style={!active ? { color: c.color } : undefined} />
                            </div>
                            <div className="mono text-[11px] font-black mt-3">{c.name}</div>
                            <div className={`mono text-[10px] ${active ? 'text-black/50' : 'text-white/30'}`}>{c.code} • {c.desc}</div>
                            {active && <span className="mt-2 inline-flex mono text-[10px] font-black px-2 py-1 rounded-full bg-[#8AD0FF] text-[#05080B]">ВЫБРАН</span>}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="rounded-[22px] border border-white/10 bg-[#0A1418] p-6">
                    <h3 className="display text-[16px] font-black flex items-center gap-2"><Trophy className="w-4 h-4 text-[#FFD12E]" /> ХРОНИКА СЧЁТА 10:9</h3>
                    <div className="mt-4 space-y-2 mono text-xs">
                      <div className="rounded-xl bg-[#8AD0FF]/10 border border-[#8AD0FF]/20 p-3 flex items-center justify-between">
                        <span className="font-bold text-white/60">Волна 19</span>
                        <span className="font-black text-[#8AD0FF]">СТАЛЬ 10 — ПЛОТЬ 9</span>
                        <span className="text-emerald-400 font-black">✓ РУБЕЖ УДЕРЖАН</span>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center justify-between opacity-60">
                        <span className="font-bold">Волна 18</span>
                        <span className="font-black">9 : 9 — НИЧЬЯ</span>
                        <span className="text-white/40">КРИКУН ПРОРВАЛСЯ</span>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center justify-between opacity-40">
                        <span className="font-bold">Волна 17</span>
                        <span className="font-black">9 : 8 — СТАЛЬ</span>
                        <span className="text-white/40">ТУРЕЛИ СДЕРЖАЛИ</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-[22px] border border-white/10 bg-[#0A1418] p-6">
                    <h3 className="display text-[15px] font-black">БОЕЦ АВАНГАРДА</h3>
                    <div className="mt-4 flex items-center gap-3">
                      <img src={`https://i.pravatar.cc/100?u=${encodeURIComponent(name || 'avant')}`} alt="" className="w-12 h-12 rounded-xl object-cover border border-white/10" />
                      <div>
                        <div className="mono text-[13px] font-black uppercase">{name || 'БОЕЦ'}</div>
                        <div className="mono text-[11px] text-white/40">{selected.code} • {selected.name}</div>
                      </div>
                      <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="mt-4 rounded-xl bg-white p-3 flex items-center gap-2">
                      <Snowflake className="w-4 h-4 text-[#3A7BFF]" />
                      <span className="mono text-xs font-black text-[#05080B] flex-1">СТАЛЬ 10</span>
                      <span className="mono text-xs font-black text-white/20">:</span>
                      <Biohazard className="w-4 h-4 text-[#1a7a1a]" />
                      <span className="mono text-xs font-black text-[#1a4a1a]">ПЛОТЬ 9</span>
                    </div>
                    <button onClick={() => setPhase('welcome')} className="w-full mt-4 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 mono text-xs font-black inline-flex items-center justify-center gap-2">
                      <ArrowLeft className="w-3.5 h-3.5" /> ВЕРНУТЬСЯ К ПРИВЕТСТВИЮ
                    </button>
                  </div>

                  <div className="rounded-[22px] border border-[#8AD0FF]/20 bg-gradient-to-br from-[#0B1218] via-[#0B1218] to-[#0f1a0f] p-6 text-white relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#8AD0FF]/15 blur-[30px] rounded-full" />
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#6BFF6B]/10 blur-[30px] rounded-full" />
                    <div className="relative">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center"><Trophy className="w-5 h-5 text-[#05080B]" /></div>
                      <h3 className="display text-[16px] font-black mt-3 leading-tight">ЗАДАНИЕ 1 ВЫПОЛНЕНО • 10:9</h3>
                      <p className="mono text-xs leading-relaxed text-white/60 mt-1">Экран приветствия раскрывает лор и показывает итоговый счёт 10:9 — холодная сталь ведёт, но победа на волоске.</p>
                      <span className="mt-3 inline-flex mono text-[11px] font-black px-3 py-1.5 rounded-full bg-white text-[#05080B]">✓ ГОТОВО • СТАЛЬ 10 : 9 ПЛОТЬ</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center mono text-[11px] text-white/25 mt-8">Нажми «К ПРИВЕТСТВИЮ», чтобы снова увидеть экран — табло 10:9 ждёт следующего забега.</p>
            </div>
            <div className="h-[8px] w-full hazard mt-auto" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
