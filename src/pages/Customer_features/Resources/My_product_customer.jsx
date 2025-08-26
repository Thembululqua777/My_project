import { ShoppingCart } from "lucide-react";

function My_product_customer() {
    // Replace these with your real data/props
    const product = {
        name: "Minimalist Hoodie",
        price: "$59.00",
        image: "https://images.unsplash.com/photo-1520975922038-b14c3d4a52d4?q=80&w=800&auto=format&fit=crop",
        description:
            "A clean, everyday hoodie with a soft hand feel. Built for comfort, designed for simplicity.",
    };


    return (
        <div className="min-h-screen bg-black text-white antialiased flex items-center justify-center">
            <div className="w-full max-w-3xl px-6 py-12">
                {/* Heading */}
                <header className="mb-8 text-center">
                    <h1 className="text-3xl font-extrabold tracking-tight">Product Details</h1>
                </header>


                {/* Content */}
                <section className="rounded-2xl border border-white bg-black/60 overflow-hidden">
                    {/* Image */}
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/20 bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    </div>


                    {/* Info */}
                    <div className="p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                            <h2 className="text-2xl font-semibold leading-tight">{product.name}</h2>
                            <div className="text-xl font-medium text-white">{product.price}</div>
                        </div>


                        <div className="space-y-2">
                            <h3 className="text-xs uppercase tracking-wide text-white/70">Description</h3>
                            <p className="text-sm leading-relaxed text-white/90">{product.description}</p>
                        </div>

                        <button
                            type="button"
                            className="inline-flex items-center gap-2 rounded-lg border border-white text-white px-4 py-2 text-sm transition hover:bg-white hover:text-black"
                        >
                            <ShoppingCart className="h-4 w-4" />
                            Add to Cart
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default My_product_customer