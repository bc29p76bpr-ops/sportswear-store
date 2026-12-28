import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";

export default function TermsPage() {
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
        <FileText size={34} strokeWidth={1.3} />

        <p className="mb-5 mt-8 text-xs tracking-[0.35em] text-neutral-500">
          ПРАВИЛА ИСПОЛЬЗОВАНИЯ
        </p>

        <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
          УСЛОВИЯ <span className="font-light italic">ИСПОЛЬЗОВАНИЯ.</span>
        </h1>

        <p className="mt-8 text-sm leading-7 text-neutral-500">
          Добро пожаловать на сайт FORME. Используя сайт, вы соглашаетесь
          соблюдать применимые правила и условия.
        </p>

        <div className="mt-16 space-y-10 border-t border-black/10 pt-12">
          <div>
            <h2 className="text-lg font-semibold">01. ОБЩИЕ ПОЛОЖЕНИЯ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Сайт FORME находится в стадии подготовки к запуску.
              Представленная информация предназначена для ознакомления
              с брендом и будущим ассортиментом.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">02. ИНФОРМАЦИЯ О ТОВАРАХ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Изображения, описания и цены, если они используются в
              демонстрационных целях, не являются подтверждением наличия
              товара или публичной офертой.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">03. ЗАКАЗЫ И ОПЛАТА</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              На текущем этапе сайт не принимает реальные заказы и платежи.
              Оформление заказов станет доступно после официального запуска
              магазина и публикации соответствующих условий.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">04. ИНТЕЛЛЕКТУАЛЬНАЯ СОБСТВЕННОСТЬ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Название, логотип, дизайн и оригинальные материалы FORME
              могут охраняться законодательством об интеллектуальной
              собственности. Использование таких материалов без разрешения
              не допускается, если иное не предусмотрено законом.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">05. ИЗМЕНЕНИЕ УСЛОВИЙ</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              Условия могут обновляться по мере развития магазина.
              Актуальная версия будет размещаться на этой странице.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">06. ПРИМЕНИМОЕ ЗАКОНОДАТЕЛЬСТВО</h2>
            <p className="mt-4 text-sm leading-7 text-neutral-500">
              При запуске магазина окончательные условия будут подготовлены
              с учётом применимого законодательства и обязательных прав
              потребителей.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-black/10 pt-10">
          <p className="text-xs leading-6 text-neutral-400">
            ВАЖНО: ЭТА СТРАНИЦА ЯВЛЯЕТСЯ ПРЕДВАРИТЕЛЬНОЙ ИНФОРМАЦИЕЙ,
            А НЕ ОКОНЧАТЕЛЬНЫМ ЮРИДИЧЕСКИМ ДОКУМЕНТОМ.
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
