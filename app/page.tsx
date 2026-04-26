import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="pt-24">
        <div className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
          <p className="text-[var(--color-text-muted)]">
            Sections coming next.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
