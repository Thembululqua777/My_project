function Footer() {
    return (
        <footer className="bg-black text-white py-8">
            <div className="max-w-6xl mx-auto px-4 flex justify-center">
                <nav className="flex flex-wrap justify-center gap-6 text-gray-400">
                    <a href="#" className="hover:text-white transition">About</a>
                    <a href="#" className="hover:text-white transition">Copyright</a>
                    <a href="#" className="hover:text-white transition">Privacy</a>
                    <a href="#" className="hover:text-white transition">Help</a>
                </nav>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
                © 2025 YourCompany. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer