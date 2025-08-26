

function Register_as_vendor_page() {

    return (


        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="w-full max-w-sm px-6">
                <h1 className="text-3xl font-bold text-center mb-8">Register as Vendor</h1>

                <form className="space-y-5">
                    <div>
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full px-4 py-2 rounded-lg
                                       bg-transparent text-white placeholder-white caret-white
                                       border border-white
                                       outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-2 rounded-lg
                                       bg-transparent text-white placeholder-white caret-white
                                       border border-white
                                       outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Business Name"
                            className="w-full px-4 py-2 rounded-lg
                                       bg-transparent text-white placeholder-white caret-white
                                       border border-white
                                       outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Business Address"
                            className="w-full px-4 py-2 rounded-lg
                                       bg-transparent text-white placeholder-white caret-white
                                       border border-white
                                       outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                        />
                    </div>

                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            className="w-full px-4 py-2 rounded-lg
                                       bg-transparent text-white placeholder-white caret-white
                                       border border-white
                                       outline-none focus:ring-2 focus:ring-white/60 focus:border-white"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg
                                   border border-white text-white bg-transparent
                                   font-semibold tracking-wide
                                   transition duration-300
                                   hover:bg-white hover:text-black"
                    >
                        Create Account
                    </button>
                </form>

                <div className="mt-6">
                    <button
                        type="button"
                        className="w-full py-2 rounded-lg
                                   border border-white text-white bg-transparent
                                   transition duration-300
                                   hover:bg-white hover:text-black"
                    >
                        Back to Login
                    </button>
                </div>
            </div>
        </div>

    );
}

export default Register_as_vendor_page