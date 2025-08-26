function Header() {

    return (
        <header className="bg-black text-white">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">Thembululqua</h1>
                <nav className="flex gap-6 text-gray-400">
                    <a href="#" className="hover:text-white transition">My Account</a>
                </nav>
            </div>
        </header>
    )
}

export default Header