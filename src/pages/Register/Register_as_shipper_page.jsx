function Register_as_shipper_page() {
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="w-full max-w-sm px-6">
                <h1 className="text-3xl font-bold text-center mb-8">Register as Shipper</h1>

                <form className="space-y-5">
                    {/* Username */}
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

                    {/* Password */}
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

                    {/* Distribution Hub */}
                    <div>
                        <div className="relative">
                            <select
                                defaultValue=""
                                className="w-full px-4 py-2 rounded-lg
                                           bg-transparent text-white caret-white
                                           border border-white outline-none
                                           focus:ring-2 focus:ring-white/60 focus:border-white
                                           appearance-none"
                            >
                                <option value="" disabled className="bg-black text-white/70">
                                    Select Distribution Hub
                                </option>
                                <option value="hub1" className="bg-black text-white">Hub 1</option>
                                <option value="hub2" className="bg-black text-white">Hub 2</option>
                                <option value="hub3" className="bg-black text-white">Hub 3</option>
                            </select>
                            {/* minimal chevron */}
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span>
                        </div>
                    </div>

                    {/* Distribution Address */}
                    <div>
                        <div className="relative">
                            <select
                                defaultValue=""
                                className="w-full px-4 py-2 rounded-lg
                                           bg-transparent text-white caret-white
                                           border border-white outline-none
                                           focus:ring-2 focus:ring-white/60 focus:border-white
                                           appearance-none"
                            >
                                <option value="" disabled className="bg-black text-white/70">
                                    Select Distribution Address
                                </option>
                                <option value="address1" className="bg-black text-white">123 Main St, City A</option>
                                <option value="address2" className="bg-black text-white">456 Oak Rd, City B</option>
                                <option value="address3" className="bg-black text-white">789 Pine Ave, City C</option>
                            </select>
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">⌄</span>
                        </div>
                    </div>

                    {/* Avatar – custom upload (no native button) */}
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

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg
                                   border border-white text-white bg-transparent
                                   transition duration-300
                                   hover:bg-white hover:text-black"
                    >
                        Create Account
                    </button>
                </form>

                {/* Back */}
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

export default Register_as_shipper_page