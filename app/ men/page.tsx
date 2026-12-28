import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function MenPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#171717]">
      <header className="flex items-center justify-between border-b border-black/10 px-6 py-6 md:px-12">
        <Link href="/" className="text-2xl font-black tracking-[0.2em]">
          FORME<span className="text-[#b69b68]">.</span>
        </Link>

        <Link href="/" className="flex items-center gap-2 text-xs tracking-widest">
          <ArrowLeft size={16} />
          ГЛАВНАЯ
        </Link>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
        <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
          FORME / MEN
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
          МУЖСКАЯ
          <br />
          <span className="italic font-light">КОЛЛЕКЦИЯ.</span>
        </h1>

        <p className="mt-8 max-w-xl text-sm leading-7 text-neutral-500 md:text-base">
          Функциональная спортивная одежда для движения, тренировок и
          повседневной жизни. Найди свой стиль вместе с FORME.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="relative flex min-h-[320px] items-end overflow-hidden bg-neutral-900 p-8 text-white md:min-h-[480px]">
            <div>
              <p className="mb-3 text-xs tracking-[0.3em] text-white/60">
                01 / TRAINING
              </p>
              <h2 className="text-3xl font-semibold">ТРЕНИРОВКИ</h2>
              <p className="mt-3 text-sm text-white/70">
                Одежда для твоих ежедневных целей.
              </p>
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-end overflow-hidden bg-[#dedbd4] p-8 md:min-h-[480px]">
            <div>
              <p className="mb-3 text-xs tracking-[0.3em] text-neutral-500">
                02 / EVERYDAY
              </p>
              <h2 className="text-3xl font-semibold">НА КАЖДЫЙ ДЕНЬ</h2>
              <p className="mt-3 text-sm text-neutral-600">
                Комфорт и минимализм без компромиссов.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-black/10 pt-8">
          <p className="text-xs tracking-widest text-neutral-500">
            КОЛЛЕКЦИЯ СКОРО ПОЯВИТСЯ
          </p>
          <p className="mt-3 text-sm text-neutral-500">
            Сейчас мы готовим первую коллекцию FORME. Каталог будет
            опубликован после подтверждения товаров.
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 text-xs font-semibold tracking-widest"
        >
          ВЕРНУТЬСЯ НА ГЛАВНУЮ <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 text-center text-xs tracking-widest text-neutral-500">
        © 2027 FORME. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
      </footer>
    </main>
  );
}
