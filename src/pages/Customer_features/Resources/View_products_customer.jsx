import { Search, ShoppingCart } from "lucide-react";

const SAMPLE_PRODUCTS = [
    {
        id: 1,
        name: "Minimalist Hoodie",
        image:
            "https://images.unsplash.com/photo-1520975922038-b14c3d4a52d4?q=80&w=1200&auto=format&fit=crop",
        description:
            "A clean, everyday hoodie with a soft hand feel. Built for comfort, designed for simplicity.",
        seller: "Lucas",
        price: "$59"
    },
    {
        id: 2,
        name: "Everyday Tee",
        image:
            "https://images.unsplash.com/photo-1520975979643-cc581b7ff81c?q=80&w=1200&auto=format&fit=crop",
        description: "Ultra-soft cotton tee with a timeless cut.",
        seller: "Lucas",
        price: "$32"
    },
    {
        id: 3,
        name: "Tapered Sweatpants",
        image:
            "https://images.unsplash.com/photo-1525171254930-643fc658b64e?q=80&w=1200&auto=format&fit=crop",
        description: "Streamlined fit with premium fleece for all-day ease.",
        seller: "Arnold",
        price: "$47"
    },
    {
        id: 4,
        name: "Lightweight Cap",
        image:
            "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop",
        description: "Breathable paneling and minimal branding.",
        seller: "Sterak",
        price: "$94"
    },
];
const startIndex = 0;

function View_products_customer() {
    return (
        <div className="min-h-screen bg-black text-white antialiased">
            <div className="mx-auto w-full max-w-6xl px-6 py-12">
                {/* Heading */}
                <header className="mb-12 text-center">
                    <h1 className="text-3xl font-extrabold tracking-tight mb-6">
                        View Products
                    </h1>

                    {/* Flex container: search left, cart right */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        {/* Search Bar */}
                        <div
                            className="relative w-full max-w-md"
                            role="search"
                            aria-label="Search products"
                        >
                            <span
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                                aria-hidden
                            >
                                <Search className="h-5 w-5 text-white/60" />
                            </span>

                            <input
                                id="product-search"
                                type="search"
                                placeholder="Search products…"
                                className="w-full rounded-xl border border-white/20 bg-black/60 py-2.5 pl-10 pr-24 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/40 focus:bg-black/70"
                                autoComplete="off"
                            />

                            {/* Decorative search button */}
                            <button
                                type="button"
                                aria-label="Search"
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs text-white/80 hover:bg-white hover:text-black"
                            >
                                Search
                            </button>
                        </div>

                        {/* Cart Button */}
                        <button
                            type="button"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-black/50 px-4 py-2 text-sm font-medium text-white hover:bg-white hover:text-black transition"
                        >
                            <ShoppingCart className="h-4 w-4" />
                            Go to Cart
                        </button>
                    </div>
                </header>


                {/* Empty state */}
                {SAMPLE_PRODUCTS.length === 0 ? (
                    <div className="flex h-64 items-center justify-center rounded-2xl border border-white/20">
                        <p className="text-sm text-white/70">No products to show.</p>
                    </div>
                ) : (
                    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {SAMPLE_PRODUCTS.slice(startIndex, startIndex + 6).map((p) => (
                            <article
                                key={p.id}
                                className="group relative overflow-hidden rounded-2xl border border-white bg-black/60 transition hover:shadow-[0_0_0_1px_#fff]"
                            >
                                {/* Image */}
                                <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/20 bg-black">
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Info */}
                                <div className="p-5">
                                    <span className="block text-sm font-medium text-white/70">{p.price}</span>
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="text-lg font-semibold leading-tight line-clamp-2">
                                            {p.name}
                                        </h2>
                                        <span className="text-sm text-white/60">{p.seller}</span>
                                    </div>

                                    {p.description && (
                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/85">
                                            {p.description}
                                        </p>
                                    )}
                                </div>
                            </article>
                        ))}
                    </section>
                )}
                <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm">
                    <button
                        type="button"
                        className="rounded-full border border-white/40 px-3 py-1 transition hover:bg-white hover:text-black"
                    >
                        &lt;
                    </button>
                    <div className="flex items-center gap-2">
                        <input
                            type="number"
                            defaultValue={1}
                            min={1}
                            max={6}
                            className="w-12 rounded-md border border-white/40 bg-black/40 text-center text-sm font-semibold text-white focus:border-white focus:outline-none"
                        />
                        <span className="text-white/70">/ 6</span>
                    </div>
                    <button
                        type="button"
                        className="rounded-full border border-white/40 px-3 py-1 transition hover:bg-white hover:text-black"
                    >
                        &gt;
                    </button>
                </nav>
            </div>
        </div>
    )
}

export default View_products_customer