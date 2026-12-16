const products = [
  { name: 'ILPHOTEX Shop', image: '/products/ilphotex-shop.png' },
  { name: 'Inoni Education System', image: '/products/ilphotex-academy.png' },
  { name: 'Rwanda House Land', image: '/products/rwanda-house-land.png' },
];

export default function OurProducts() {
  return (
    <section aria-labelledby="our-products-title" className="relative overflow-hidden bg-[#101D49] px-5 py-14 text-white sm:px-8 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#91A9D8_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
      <div className="relative mx-auto max-w-7xl">
        <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
          ILPHOTEX Ecosystem
        </span>
        <div className="mt-4 max-w-3xl">
          <h2 id="our-products-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Our Products
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100/75 sm:text-base">
            Discover digital products and services from ILPHOTEX.
          </p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.name} className="overflow-hidden rounded-xl border border-white/10 bg-white/10 p-3 transition hover:-translate-y-1 hover:bg-white/[.14] sm:p-4">
              <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-lg bg-white p-3 sm:p-4">
                <img src={product.image} alt={`${product.name} logo`} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <h3 className="px-1 pb-1 pt-4 text-base font-bold text-white sm:text-lg">{product.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}