function My_account_shipper() {
    return (
        <div className="min-h-screen bg-black text-white antialiased">
            <div className="mx-auto max-w-3xl px-6 py-12">
                {/* Heading */}
                <header className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center">
                        My Account
                    </h1>
                </header>


                {/* Card */}
                <section className="rounded-2xl border border-white bg-black/60">
                    {/* Profile Row */}
                    <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-20 w-20 overflow-hidden rounded-full border border-white">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="https://api.dicebear.com/9.x/initials/svg?seed=Customer"
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div>
                                <p className="text-base font-semibold">Jane Doe</p>
                            </div>
                        </div>


                        <div className="flex items-center gap-3">
                            <button className="rounded-full border border-white px-4 py-2 text-sm hover:bg-white hover:text-black transition">
                                Change photo
                            </button>
                        </div>
                    </div>


                    {/* Divider */}
                    <div className="h-px w-full bg-white/20" />


                    {/* Details grid */}
                    <dl className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
                        <div className="rounded-xl border border-white bg-black/60 p-4">
                            <dt className="text-xs uppercase tracking-wide text-white/70">Account Type</dt>
                            <dd className="mt-1 text-base">Shipper</dd>
                        </div>


                        <div className="rounded-xl border border-white bg-black/60 p-4">
                            <dt className="text-xs uppercase tracking-wide text-white/70">Username</dt>
                            <dd className="mt-1 text-base">Jane Doe</dd>
                        </div>


                        <div className="rounded-xl border border-white bg-black/60 p-4">
                            <dt className="text-xs uppercase tracking-wide text-white/70">Distribution Hub</dt>
                            <dd className="mt-1 text-base">Lew's Nork</dd>
                        </div>


                        <div className="rounded-xl border border-white bg-black/60 p-4 sm:col-span-2">
                            <dt className="text-xs uppercase tracking-wide text-white/70">Distribution Address</dt>
                            <dd className="mt-1 text-base">8 street</dd>
                        </div>
                    </dl>
                </section>


                {/* Sub-actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button className="rounded-full border border-white px-4 py-2 text-sm text-white hover:bg-white hover:text-black transition">
                        Log out
                    </button>
                </div>
            </div>
        </div>
    )
}

export default My_account_shipper