'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

function Cloud({ left, top, delay, size = 'text-3xl' }: { left: string; top: string; delay: number; size?: string }) {
  return (
    <motion.div
      className={`absolute ${size} select-none`}
      style={{ left, top }}
      animate={{ x: [0, 15, 0] }}
      transition={{ duration: 6, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      ☁️
    </motion.div>
  );
}

function Coin({ left, top, delay }: { left: string; top: string; delay: number }) {
  return (
    <motion.div
      className="absolute text-xl select-none"
      style={{ left, top }}
      animate={{ scaleX: [1, 0.2, 1] }}
      transition={{ duration: 1, repeat: Infinity, delay }}
    >
      🪙
    </motion.div>
  );
}

export default function CoverPage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 text-center relative overflow-hidden min-h-[100dvh]">
      <Cloud left="5%" top="8%" delay={0} />
      <Cloud left="65%" top="5%" delay={1.5} size="text-2xl" />
      <Cloud left="35%" top="18%" delay={3} size="text-2xl" />

      <Coin left="12%" top="30%" delay={0.3} />
      <Coin left="82%" top="35%" delay={0.8} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <motion.div
          className="mx-auto mb-4 sm:mb-6 w-12 h-12 sm:w-16 sm:h-16 bg-muted pixel-border flex items-center justify-center text-lg sm:text-2xl font-bold text-mario-brown cursor-pointer"
          whileTap={{ y: -8 }}
          transition={{ type: 'spring', stiffness: 500 }}
        >
          ?
        </motion.div>

        <p className="text-muted text-[8px] sm:text-[10px] tracking-[0.2em] uppercase mb-3">
          WORLD 1-1
        </p>
        <h1 className="text-xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 leading-relaxed drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
          🍄 ЛЁГКИЙ
          <br />
          ПУТЬ 🍄
        </h1>
        <p className="text-sm sm:text-base max-w-xs sm:max-w-md mx-auto mb-8 sm:mb-10 leading-relaxed drop-shadow-[1px_1px_0_rgba(0,0,0,0.3)]">
          8-bit приключение к свободе от курения.
          <br />
          По методу Аллана Карра.
        </p>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/quiz"
            className="inline-block bg-accent text-foreground font-bold px-6 sm:px-8 py-3 sm:py-4 pixel-border text-[10px] sm:text-sm hover:bg-accent-dim transition-colors uppercase tracking-wider"
          >
            ▶ START
          </Link>
          <p className="text-[7px] sm:text-[8px] text-muted">© 2026 LEGKIY PUT</p>
        </div>
      </motion.div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 ground-blocks border-t-4 border-black" />

      {/* Pipes - hidden on very small screens */}
      <div className="hidden sm:block absolute bottom-16 left-[10%] w-12 h-20 bg-mario-green border-2 border-black">
        <div className="w-16 h-6 bg-mario-green border-2 border-black -ml-2 -mt-0.5" />
      </div>
      <div className="hidden sm:block absolute bottom-16 right-[8%] w-12 h-28 bg-mario-green border-2 border-black">
        <div className="w-16 h-6 bg-mario-green border-2 border-black -ml-2 -mt-0.5" />
      </div>
    </main>
  );
}
