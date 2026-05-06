export default function Home() {
  return (
    <>
      <header>
        <div className="container mx-auto">
          <div className="flex items-center justify-between py-4">
            <div className="text-black-500 text-2xl leading-110 -tracking-4 font-bold">
              Bouncy
            </div>
            <nav>
              <ul className="flex items-center gap-14">
                <li className="text-primary text-base font-semibold leading-160 font-dm">
                  Home
                </li>
                <li className="text-black-400 text-base leading-160 font-dm">
                  About Us
                </li>
                <li className="text-black-400 text-base leading-160 font-dm">
                  Classes
                </li>
                <li className="text-black-400 text-base leading-160 font-dm">
                  Pricing
                </li>
              </ul>
            </nav>
            <div className="text-white font-dm text-lg leading-160 px-8 py-4 rounded-full bg-primary">
              Contact Us
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="pt-10 pb-20">
          <div className="container mx-auto">
            <div className="space-y-14">
              <h1 className="max-w-4xl mx-auto text-black-500 text-8xl leading-110 font-bold text-center">
                ACE YOUR GAME WITH BOUNCY
              </h1>
              <div className="bg-gray-200 w-full pt-32 pb-8 px-8 rounded-3xl">
                <div className="space-y-20">
                  <h2 className="text-white uppercase text-8xl leading-110 font-bold text-center">
                    Game Starts Here
                  </h2>
                  <div className="flex items-center justify-between">
                    <p className="max-w-130 text-white text-base leading-160">
                      Train with expert coaches, access world-class courts, and
                      build skills step by step, whether you’re a beginner or
                      aiming for competition.
                    </p>
                    <div className="font-dm text-black leading-160 text-lg flex items-center gap-4 p-2 pl-8 bg-white rounded-full">
                      Join Now
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-white"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
