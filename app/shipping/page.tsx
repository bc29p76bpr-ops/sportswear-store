import Link from "next/link";
import { ArrowLeft, Package, RefreshCw, Truck, ArrowRight } from "lucide-react";

export default function ShippingPage() {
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

      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
          ИНФОРМАЦИЯ ДЛЯ ПОКУПАТЕЛЕЙ
        </p>

        <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
          ДОСТАВКА И <span className="font-light italic">ВОЗВРАТ.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-sm leading-7 text-neutral-500">
          Мы готовим условия доставки и возврата для будущего запуска
          интернет-магазина FORME.
        </p>

        <div className="mt-16 space-y-12 border-t border-black/10 pt-12">
          <div className="flex gap-5">
            <Truck size={28} strokeWidth={1.3} />
            <div>
              <h2 className="text-xl font-semibold">ДОСТАВКА</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-500">
                Способы, сроки и стоимость доставки по России будут
                опубликованы после заключения соглашения с логистическим
                партнёром.
              </p>
              <p className="mt-3 text-xs tracking-widest text-neutral-400">
                УСЛОВИЯ УТОЧНЯЮТСЯ
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <RefreshCw size={28} strokeWidth={1.3} />
            <div>
              <h2 className="text-xl font-semibold">ВОЗВРАТ И ОБМЕН</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-500">
                Порядок возврата и обмена товаров будет опубликован до
                начала приёма реальных заказов с учётом действующего
                законодательства Российской Федерации.
              </p>
              <p className="mt-3 text-xs tracking-widest text-neutral-400">
                УСЛОВИЯ УТОЧНЯЮТСЯ
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <Package size={28} strokeWidth={1.3} />
            <div>
              <h2 className="text-xl font-semibold">СТАТУС ЗАКАЗА</h2>
              <p className="mt-4 text-sm leading-7 text-neutral-500">
                После запуска магазина покупатели смогут получать
                информацию о статусе своего заказа и доставке.
              </p>
              <p className="mt-3 text-xs tracking-widest text-neutral-400">
                СКОРО
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-black/10 pt-10">
          <p className="text-sm leading-7 text-neutral-500">
            Важно: до официальной публикации окончательных условий
            магазин не принимает реальные заказы.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-3 text-xs font-semibold tracking-widest"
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
