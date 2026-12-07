// Placeholder home page. The Catalog thread replaces this with the product grid.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="bg-primary px-4 py-4">
        <p className="font-heading text-xl font-semibold text-white">
          The Mart Tools
        </p>
      </header>
      <section className="px-4 py-8">
        <h1 className="text-2xl font-semibold">Kitchen gadgets</h1>
        <p className="mt-2">Products are coming soon.</p>
      </section>
    </main>
  );
}
