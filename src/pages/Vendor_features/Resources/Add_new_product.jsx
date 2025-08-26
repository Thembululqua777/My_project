import { useState } from "react";

function Add_new_product() {
    const [preview, setPreview] = useState("");

    function handleImageChange(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setPreview(url);
    }


    return (
        <div className="min-h-screen bg-black text-white antialiased flex items-center justify-center">
            <div className="w-full max-w-lg px-6 py-12">
                {/* Heading */}
                <h1 className="text-3xl font-bold mb-8 text-center">Add New Product</h1>


                <form className="space-y-6">
                    {/* Product Name */}
                    <div>
                        <label className="block text-sm mb-1">Product Name</label>
                        <input
                            type="text"
                            placeholder="10-20 characters"
                            className="w-full px-4 py-2 rounded-lg bg-transparent border border-white placeholder-white text-white outline-none focus:ring-2 focus:ring-white/60 placeholder:text-gray-500 placeholder:opacity-100"
                        />
                    </div>


                    {/* Price */}
                    <div>
                        <label className="block text-sm mb-1">Price</label>
                        <input
                            type="number"
                            placeholder="Positive number"
                            className="w-full px-4 py-2 rounded-lg bg-transparent border border-white placeholder-white text-white outline-none focus:ring-2 focus:ring-white/60 placeholder:text-gray-500 placeholder:opacity-100"
                        />
                    </div>


                    {/* Image (full-width chooser + persistent preview slot) */}
                    <div>
                        <label htmlFor="image" className="block text-sm mb-2">Image</label>
                        <input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className={`w-full px-4 py-2 rounded-lg
               bg-transparent text-white
               border border-white outline-none
               focus:ring-2 focus:ring-white/60 focus:border-white
               file:hidden cursor-pointer`}
                        />


                        {/* Preview slot is always visible */}
                        <div className="mt-3 h-28 w-28 overflow-hidden rounded-lg border border-white/80 grid place-items-center">
                            {preview ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                            ) : (
                                <span className="text-[10px] text-white/60">Preview</span>
                            )}
                        </div>
                    </div>


                    {/* Description */}
                    <div>
                        <label className="block text-sm mb-1">Description</label>
                        <textarea
                            rows={5}
                            placeholder="At most 500 characters"
                            className="w-full px-4 py-2 rounded-lg bg-transparent border border-white placeholder-white text-white outline-none focus:ring-2 focus:ring-white/60 placeholder:text-gray-500 placeholder:opacity-100"
                        />
                    </div>


                    {/* Buttons */}
                    <div className="flex justify-center gap-4">
                        <button
                            type="submit"
                            className="px-6 py-2 rounded-lg border border-white text-white hover:bg-white hover:text-black transition"
                        >
                            Create
                        </button>
                        <button
                            type="button"
                            className="px-6 py-2 rounded-lg border border-white text-white hover:bg-white hover:text-black transition"
                        >
                            Back
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Add_new_product