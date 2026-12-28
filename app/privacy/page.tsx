import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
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

      <section className="mx-auto max-w-4xl px-6 py-20 md:py-28">
        <ShieldCheck size={34} strokeWidth={1.3} />

        <p className="mb-5 mt-8 text-xs tracking-[0.35em] text-neutral-500">
          ЗАЩИТА ИНФОРМАЦИИ
        </p>

        <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
          ПОЛИТИКА <span className="font-light italic">КОНФИДЕНЦИАЛЬНОСТИ.</span>
        </h1>

        <p className="mt-8 text-sm leading-7 text-neutral-500">
          FORME уважает конфиденциальность посетителей сайта и стремится
          ответственно относиться к персональным данным.
        </p>

        <div className="mt-16 space-y-10 border-t border-black/10 pt-12">
          <div>
            <h2 className="text-lg font-semibold">01. ОБЩИЕ ПОЛОЖЕНИЯ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Настоящая страница описывает основные принципы обработки
              персональных данных при использовании сайта FORME. Окончательная
              политика будет опубликована до начала сбора данных клиентов.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">02. КАКИЕ ДАННЫЕ МОГУТ СОБИРАТЬСЯ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              При запуске магазина для оформления заказов могут потребоваться
              имя, контактный телефон, адрес электронной почты и адрес доставки.
              Сейчас сайт не оформляет реальные заказы.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">03. ЦЕЛИ ОБРАБОТКИ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Данные могут использоваться для обработки заказов, связи
              с покупателями, организации доставки и выполнения требований
              законодательства.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">04. ЗАЩИТА ДАННЫХ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              До запуска магазина будут определены необходимые технические
              и организационные меры защиты информации, а также порядок
              доступа и хранения данных.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">05. КОНТАКТЫ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Контактные данные оператора персональных данных и порядок
              направления обращений будут опубликованы до запуска магазина.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-black/10 pt-10">
          <p className="text-xs leading-6 text-neutral-400">
            ВАЖНО: ЭТО ПРЕДВАРИТЕЛЬНАЯ ИНФОРМАЦИОННАЯ СТРАНИЦА,
            А НЕ ОКОНЧАТЕЛЬНЫЙ ЮРИДИЧЕСКИЙ ДОКУМЕНТ.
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
