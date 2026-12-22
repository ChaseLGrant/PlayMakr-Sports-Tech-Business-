import { Header } from "./header";
import { Footer } from "./footer";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="bg-bone pb-24 pt-32 sm:pt-40">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-display text-[2.5rem] leading-[0.95] text-ink sm:text-[3.4rem]">{title}</h1>
          <p className="label mt-4 text-ash-600">Last updated {updated}</p>
          <div className="mt-8 border border-ink p-4 text-sm text-ink">
            Template notice: this document is a starting point and has not been reviewed by a lawyer. Have it reviewed
            for your business and jurisdiction before launch.
          </div>
          <div className="mt-10 space-y-6 text-[15.5px] leading-relaxed text-ash-700 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
