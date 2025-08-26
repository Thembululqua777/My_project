function Login_page() {
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="w-full max-w-sm px-6">
                <h1 className="text-3xl font-bold text-center mb-8">Login</h1>

                <form className="space-y-4">
                    <input
                        placeholder="Username"
                        type="text"
                        className="w-full px-4 py-2 rounded-lg
                                   bg-transparent text-white placeholder-white
                                   border border-white
                                   outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        className="w-full px-4 py-2 rounded-lg
                                   bg-transparent text-white placeholder-white
                                   border border-white
                                   outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                    />
                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg border border-white text-white bg-transparent
                                   font-semibold tracking-wide transition duration-300
                                   hover:bg-white hover:text-black"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-6 space-y-2">
                    <button className="w-full py-2 rounded-lg border border-white text-white bg-transparent transition duration-300 hover:bg-white hover:text-black">
                        Register as Vendor
                    </button>
                    <button className="w-full py-2 rounded-lg border border-white text-white bg-transparent transition duration-300 hover:bg-white hover:text-black">
                        Register as Customer
                    </button>
                    <button className="w-full py-2 rounded-lg border border-white text-white bg-transparent transition duration-300 hover:bg-white hover:text-black">
                        Register as Shipper
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login_page;
