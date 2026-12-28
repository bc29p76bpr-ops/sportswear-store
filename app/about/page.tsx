import Link from "next/link";
import { ArrowLeft, ArrowRight, Target, Heart, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">
      <header className="flex items-center justify-between border-b border-black/10 px-6 py-6 md:px-12">
        <Link href="/" className="text-2xl font-black tracking-[0.2em]">
          FORME<span className="text-[#b69b68]">.</span>
        </Link>
        <Link href="/" className="flex items-center gap-2 text-xs tracking-widest">
          <ArrowLeft size={16} /> ГЛАВНАЯ
        </Link>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-32">
        <p className="mb-6 text-xs tracking-[0.35em] text-neutral-500">
          НАША ФИЛОСОФИЯ
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-8xl">
          ФОРМА —
          <br />
          ЭТО <span className="font-light italic">ТВОЙ ПУТЬ.</span>
        </h1>

        <p className="mt-10 max-w-2xl text-base leading-8 text-neutral-600 md:text-xl">
          FORME создаётся для людей, которые выбирают движение,
          постоянное развитие и уверенность в себе. Мы стремимся
          объединить функциональность спортивной одежды с эстетикой
          современного минимализма.
        </p>

        <div className="mt-24 grid gap-12 border-t border-black/10 pt-12 md:grid-cols-3">
          <div>
            <Target size={28} strokeWidth={1.3} />
            <h2 className="mt-6 text-xl font-semibold">НАША ЦЕЛЬ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Создавать одежду, которая поддерживает активный образ жизни
              и помогает чувствовать себя уверенно.
            </p>
          </div>

          <div>
            <Heart size={28} strokeWidth={1.3} />
            <h2 className="mt-6 text-xl font-semibold">НАШ ПОДХОД</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Внимание к деталям, сдержанный дизайн и комфорт в каждом
              элементе.
            </p>
          </div>

          <div>
            <Zap size={28} strokeWidth={1.3} />
            <h2 className="mt-6 text-xl font-semibold">НАШ ПРИНЦИП</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Двигаться вперёд, развиваться и становиться лучше каждый день.
            </p>
          </div>
        </div>

        <div className="mt-24 border-t border-black/10 pt-12">
          <p className="text-xs tracking-[0.3em] text-neutral-500">
            FORME — MOVE WITH PURPOSE
          </p>
          <h2 className="mt-6 text-4xl font-semibold md:text-6xl">
            НАЙДИ СВОЮ <span className="font-light italic">ФОРМУ.</span>
          </h2>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-3 text-xs font-semibold tracking-widest"
          >
            ВЕРНУТЬСЯ НА ГЛАВНУЮ <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 text-center text-xs tracking-widest text-neutral-500">
        © 2027 FORME. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
      </footer>
    </main>
  );
}
