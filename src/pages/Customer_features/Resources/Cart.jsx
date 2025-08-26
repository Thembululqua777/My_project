import { Search } from "lucide-react";

// UI-only sample data
const SAMPLE_CART = [
    {
        id: 1,
        name: "Minimalist Hoodie",
        image:
            "https://images.unsplash.com/photo-1520975922038-b14c3d4a52d4?q=80&w=1200&auto=format&fit=crop",
        price: "$68.00",
        quantity: 2,
        totalPrice: "$136.00",
    },
    {
        id: 2,
        name: "Everyday Tee",
        image:
            "https://images.unsplash.com/photo-1520975979643-cc581b7ff81c?q=80&w=1200&auto=format&fit=crop",
        price: "$28.00",
        quantity: 3,
        totalPrice: "$84.00",
    },
    {
        id: 3,
        name: "Tapered Sweatpants",
        image:
            "https://images.unsplash.com/photo-1525171254930-643fc658b64e?q=80&w=1200&auto=format&fit=crop",
        price: "$74.00",
        quantity: 1,
        totalPrice: "$74.00",
    },
    {
        id: 4,
        name: "Lightweight Cap",
        image:
            "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop",
        price: "$22.00",
        quantity: 2,
        totalPrice: "$44.00",
    },
    { id: 5, name: "Crew Socks (3-pack)", image: "https://images.unsplash.com/photo-1542060748-10c28b62716f?q=80&w=1200&auto=format&fit=crop", price: "$16.00", quantity: 2, totalPrice: "$32.00" },
    { id: 6, name: "Athletic Shorts", image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop", price: "$36.00", quantity: 1, totalPrice: "$36.00" },
    { id: 7, name: "Fleece Zip Jacket", image: "https://images.unsplash.com/photo-1503342452485-86ff0a9294f1?q=80&w=1200&auto=format&fit=crop", price: "$92.00", quantity: 1, totalPrice: "$92.00" },
    { id: 8, name: "Rib Tank", image: "https://images.unsplash.com/photo-1520975693410-001d7a9f38dc?q=80&w=1200&auto=format&fit=crop", price: "$24.00", quantity: 4, totalPrice: "$96.00" },
    { id: 9, name: "Wool Beanie", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop", price: "$18.00", quantity: 2, totalPrice: "$36.00" },
    { id: 10, name: "Canvas Tote", image: "https://images.unsplash.com/photo-1520975719430-1a0f5a5c22c4?q=80&w=1200&auto=format&fit=crop", price: "$30.00", quantity: 1, totalPrice: "$30.00" },
    // more items would paginate; showing 10 per page
];

function Cart() {
    return (
        <div className="min-h-screen bg-black text-white antialiased">
            <div className="mx-auto w-full max-w-6xl px-6 py-12">
                {/* Centered header */}
                <header className="mb-8">
                    {/* Header */}
                    <h1 className="text-center text-3xl font-extrabold tracking-tight">
                        Your Cart
                    </h1>

                    {/* Total */}
                    <div className="mt-3 inline-block rounded-lg border border-white/30 bg-black/40 px-4 py-2 text-sm font-semibold text-white">
                        <span className="mr-2 text-white/70">Total:</span>
                        <span>20</span>
                    </div>

                    {/* Distribution hub */}
                    <div className="mt-3">
                        <select
                            defaultValue=""
                            className="w-64 rounded-xl border border-white/20 bg-black/60 px-3 py-2 text-sm text-white outline-none transition focus:border-white/40 focus:bg-black/70"
                        >
                            <option value="" disabled>
                                Choose distribution hub
                            </option>
                            <option value="hub1">Distribution Hub 1</option>
                            <option value="hub2">Distribution Hub 2</option>
                            <option value="hub3">Distribution Hub 3</option>
                        </select>
                    </div>

                    {/* Search + order */}
                    <div className="mt-4 flex w-full max-w-6xl items-center gap-3">
                        {/* Search */}
                        <div className="relative flex-1" role="search" aria-label="Search in cart">
                            <span
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                                aria-hidden
                            >
                                <Search className="h-5 w-5 text-white/60" />
                            </span>
                            <input
                                type="search"
                                placeholder="Search items in your cart…"
                                className="w-full rounded-xl border border-white/20 bg-black/60 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-white/40 focus:bg-black/70"
                                autoComplete="off"
                            />
                        </div>

                        {/* Order button */}
                        <button
                            type="button"
                            className="shrink-0 rounded-lg border border-white/30 bg-black/40 px-3 py-2 text-xs font-medium text-white hover:bg-white hover:text-black transition"
                        >
                            Order
                        </button>
                    </div>
                </header>

                {/* List of product cards (10 per page) */}
                <section className="space-y-3">
                    {SAMPLE_CART.slice(0, 10).map((item) => (
                        <article
                            key={item.id}
                            className="group relative flex items-center gap-4 rounded-xl border border-white/15 bg-black/60 p-4 transition hover:shadow-[0_0_0_1px_#ffffff]"
                        >
                            {/* Image */}
                            <div className="h-16 w-16 flex-none overflow-hidden rounded-lg border border-white/10 bg-black">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </div>

                            {/* Middle: name + unit price */}
                            <div className="min-w-0 flex-1">
                                <h2 className="truncate text-base font-semibold">{item.name}</h2>
                                <p className="mt-1 text-sm text-white/70">Price: <span className="font-medium text-white">{item.price}</span></p>
                            </div>

                            {/* Right: quantity + total */}
                            <div className="flex flex-col items-end text-sm w-[260px]">
                                <div className="flex items-center gap-3">
                                    <span className="text-white/60">Qty</span>
                                    <span className="tabular-nums font-medium">{item.quantity}</span>
                                    <span className="text-white/40">·</span>
                                    <span className="text-white/60">Total</span>
                                    <span className="tabular-nums font-semibold text-white">
                                        {item.totalPrice}
                                    </span>
                                </div>

                                {/* Remove button under total */}
                                <button
                                    type="button"
                                    className="mt-2 text-xs text-red-400 hover:text-red-300"
                                >
                                    Remove
                                </button>
                            </div>
                        </article>
                    ))}
                </section>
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
    );
}

export default Cart;
