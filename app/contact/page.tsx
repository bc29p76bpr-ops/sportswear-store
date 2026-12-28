import Link from "next/link";
import { ArrowLeft, Mail, Instagram, ArrowRight } from "lucide-react";

export default function ContactPage() {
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
          МЫ ВСЕГДА НА СВЯЗИ
        </p>

        <h1 className="text-5xl font-semibold leading-tight md:text-8xl">
          ЕСТЬ <span className="font-light italic">ВОПРОСЫ?</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-neutral-500">
          Мы будем рады ответить на ваши вопросы о FORME, будущих коллекциях
          и сотрудничестве.
        </p>

        <div className="mt-20 grid gap-8 border-t border-black/10 pt-12 md:grid-cols-2">
          <div>
            <Mail size={28} strokeWidth={1.3} />
            <h2 className="mt-6 text-xl font-semibold">ЭЛЕКТРОННАЯ ПОЧТА</h2>
            <p className="mt-3 text-sm text-neutral-500">
              По вопросам заказов и сотрудничества.
            </p>
            <p className="mt-5 text-sm text-neutral-400">
              EMAIL БУДЕТ ДОБАВЛЕН ПОЗЖЕ
            </p>
          </div>

          <div>
            <Instagram size={28} strokeWidth={1.3} />
            <h2 className="mt-6 text-xl font-semibold">INSTAGRAM</h2>
            <p className="mt-3 text-sm text-neutral-500">
              Следите за новостями и обновлениями бренда.
            </p>
            <p className="mt-5 text-sm text-neutral-400">
              INSTAGRAM БУДЕТ ДОБАВЛЕН ПОЗЖЕ
            </p>
          </div>
        </div>

        <div className="mt-20 border-t border-black/10 pt-12">
          <p className="text-xs tracking-[0.3em] text-neutral-500">
            FORME CUSTOMER CARE
          </p>
          <h2 className="mt-5 text-3xl font-semibold md:text-5xl">
            МЫ ГОТОВЫ <span className="font-light italic">ПОМОЧЬ.</span>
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
