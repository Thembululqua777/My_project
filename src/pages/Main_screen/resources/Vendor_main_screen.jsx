import { Eye, Plus } from "lucide-react";

function Vendor_main_screen() {
    return (
        /*<div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="flex gap-6">
                <button className="rounded-lg border border-white px-6 py-3 text-lg font-medium transition hover:bg-white hover:text-black">
                    View My Products
                </button>
                <button className="rounded-lg bg-white px-6 py-3 text-lg font-medium text-black transition hover:bg-neutral-200">
                    Add New Products
                </button>
            </div>
        </div>*/
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="flex gap-6">
                <button className="flex flex-col items-center justify-center w-32 h-32 rounded-xl border border-white text-center transition hover:bg-white hover:text-black">
                    <Eye className="w-8 h-8 mb-2" />
                    <span className="text-sm font-medium">View My Products</span>
                </button>
                <button className="flex flex-col items-center justify-center w-32 h-32 rounded-xl border border-white text-center transition hover:bg-white hover:text-black">
                    <Plus className="w-8 h-8 mb-2" />
                    <span className="text-sm font-medium">Add New Product</span>
                </button>
            </div>
        </div>
    )
}

export default Vendor_main_screen