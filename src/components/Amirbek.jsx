import React from 'react'

const Amirbek = () => {
    return (
        <div>
            <header className="w-full h-[70px] bg-gray-100 flex items-center justify-between px-16">


                <div className="font-semibold text-lg">
                    Superbloom
                </div>

                <nav className="flex gap-10 text-sm text-gray-700">
                    <a href="#">FORUM</a>
                    <a href="#">EVENTS</a>
                    <a href="#">THERAPY</a>
                    <a href="#">JOURNAL</a>
                </nav>

                <div className="flex items-center gap-6">
                    <button className="text-sm text-gray-700">
                        LOGIN
                    </button>

                    <button className="bg-green-900 text-white px-5 py-2 text-sm rounded">
                        SIGN UP FOR THERAPY
                    </button>
                </div>

            </header>
            <section className="w-full h-[700px] bg-[#6f8f86] flex items-center justify-end px-20">
                <div className="max-w-[450px] text-white">
                    <h1 className="text-5xl font-semibold mb-6">
                        Greatness is <br /> within us.
                    </h1>

                    <p className="text-sm mb-4 opacity-90">
                        Superbloom provides a holistic mind-body approach to mental health.
                        Together, we'll thrive.
                    </p>

                    <ul className="text-sm space-y-2 mb-6 opacity-90">
                        <li>One-on-one therapy with Superbloom vetted therapists.</li>
                        <li>Access therapist-guided group workshops and monthly cohorts.</li>
                        <li>Ask questions and engage in our secure forums.</li>
                        <li>Discover the biopsychosocial approach to mind-body wellbeing.</li>
                    </ul>

                    <button className="bg-white text-black px-6 py-2 rounded-full text-xs font-semibold">
                        LEARN MORE
                    </button>
                </div>
            </section>

            <section className="w-full h-[600px] bg-[#7c8fbe] flex items-center px-20">
                <div className="max-w-[500px] text-white">
                    <p className="text-xs tracking-widest mb-4 opacity-70">MISSION</p>

                    <h2 className="text-3xl leading-relaxed mb-6">
                        Our mental health resources are developed to encourage and bolster
                        emotional wellness. Superbloom is here to support you feeling
                        balanced in mind and body.
                    </h2>

                    <button className="border border-white px-6 py-2 rounded-full text-xs">
                        GET STARTED
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Amirbek
