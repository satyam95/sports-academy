import Image from "next/image";

export default function Home() {
  return (
    <>
      <header>
        <div className="container mx-auto">
          <div className="flex items-center justify-between py-4">
            <div className="text-black-500 text-2xl leading-110 -tracking-4 font-bold">
              Tennova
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
              <h1 className="max-w-4xl mx-auto text-black-500 uppercase text-8xl leading-110 font-bold text-center">
                ACE YOUR GAME WITH Tennova
              </h1>
              <div className="relative w-full pt-32 pb-8 px-8 rounded-3xl overflow-hidden">
                <Image
                  src="/images/hero.jpg"
                  alt="Hero Background"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="relative z-10 space-y-20">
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
        <section className="pt-20 pb-32">
          <div className="container mx-auto">
            <div className="space-y-14">
              <div className="flex items-end gap-21">
                <div className="w-1/2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary w-2 h-2 rounded-full" />
                      <div className="text-black text-base leading-160 font-dm">
                        Value
                      </div>
                    </div>
                    <h2 className="text-black text-6xl font-bold leading-110">
                      WHY WITH US
                    </h2>
                  </div>
                </div>
                <div className="w-1/2">
                  <p className="text-black-400 text-base leading-160 font-dm">
                    Tennis inspires discipline, boosts endurance, and creates
                    connections that shape your journey on and off the court.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-21">
                <div className="w-1/2">
                  <div className="grid grid-cols-2 gap-10">
                    <div className="relative w-full rounded-3xl h-110 overflow-hidden">
                      <Image
                        src="/images/why_large.jpg"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-10 h-full">
                      <div className="bg-primary rounded-3xl p-8">
                        <div className="space-y-2">
                          <h3 className="text-white text-[64px] leading-110 font-dm font-semibold">
                            95%
                          </h3>
                          <p className="text-white text-base leading-160 font-dm">
                            Students Satisfaction
                          </p>
                        </div>
                      </div>
                      <div className="relative w-full rounded-3xl h-full overflow-hidden">
                        <Image
                          src="/images/why_small.jpg"
                          alt="Hero Background"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="space-y-8">
                    <div className="flex items-start gap-8">
                      <div className="text-primary font-dm font-semibold leading-110 text-4xl">
                        01
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-black-500 leading-110 font-semibold text-2xl">
                          Fitness & Health
                        </h3>
                        <p className="text-black-300 text-base leading-160 font-dm">
                          Tennis keeps you active, improves endurance, and
                          strengthens your body.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-8">
                      <div className="text-primary font-dm font-semibold leading-110 text-4xl">
                        02
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-black-500 leading-110 font-semibold text-2xl">
                          Focus & Discipline
                        </h3>
                        <p className="text-black-300 text-base leading-160 font-dm">
                          Master concentration and develop the mental toughness
                          needed in life.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-8">
                      <div className="text-primary font-dm font-semibold leading-110 text-4xl">
                        03
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-black-500 leading-110 font-semibold text-2xl">
                          Social Connection
                        </h3>
                        <p className="text-black-300 text-base leading-160 font-dm">
                          Meet like-minded players, enjoy doubles, and expand
                          your community.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-8">
                      <div className="text-primary font-dm font-semibold leading-110 text-4xl">
                        04
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-black-500 leading-110 font-semibold text-2xl">
                          Competitive Spirit
                        </h3>
                        <p className="text-black-300 text-base leading-160 font-dm">
                          Experience the thrill of friendly matches or prepare
                          for professional tournaments.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="container mx-auto">
            <div className="relative overflow-hidden w-full h-141 rounded-3xl">
              <Image
                src="/images/video_cover.jpg"
                alt="Hero Background"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-25 h-25 rounded-full bg-white flex items-center justify-center">
                <Image src="/play.svg" alt="play icon" width={32} height={38} />
              </div>
            </div>
          </div>
        </section>
        <section className="pb-20 pt-32">
          <div className="container mx-auto">
            <div className="space-y-14">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-2 h-2 rounded-full" />
                  <div className="text-black text-base leading-160 font-dm">
                    Our Story
                  </div>
                </div>
                <h2 className="text-black text-6xl font-bold leading-110">
                  HOW BOUNCY BEGAN
                </h2>
              </div>
              <div className="space-y-11">
                <div className="max-w-[790px] ml-auto">
                  <p className="text-black-400 leading-160 text-3xl font-dm">
                    With a strong belief in community-driven sports, we built a
                    program that welcomes beginners and nurtures aspiring
                    champions.
                  </p>
                </div>
                <div className="flex items-end gap-20">
                  <div className="w-[410px] flex justify-between gap-8">
                    <div className="relative overflow-hidden w-[162px] h-[162px] rounded-3xl bg-gray-200">
                      <Image
                        src="/images/story_small.jpg"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div className="relative overflow-hidden w-[216px] h-[162px] rounded-3xl bg-gray-200">
                      <Image
                        src="/images/story_large.jpg"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="w-[850px] flex items-end justify-between">
                    <p className="text-black-400 text-base leading-160 font-dm max-w-101">
                      Every lesson is designed to balance skill, fitness, and
                      fun. Our mission is simple: to grow the love of tennis,
                      one player at a time.
                    </p>
                    <div className="text-white leading-160 font-dm text-lg bg-primary px-8 py-4 rounded-full">
                      Start Your Journey
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="space-y-14">
              <div className="flex items-end gap-16">
                <div className="w-1/2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary w-2 h-2 rounded-full" />
                      <div className="text-black text-base leading-160 font-dm">
                        Courts
                      </div>
                    </div>
                    <h2 className="text-black text-6xl font-bold leading-110">
                      YOUR TENNIS SPACES
                    </h2>
                  </div>
                </div>
                <div className="w-1/2">
                  <p className="text-right text-black-400 text-base leading-160 font-dm">
                    Play on world-class courts designed for every player’s
                    needs.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-16">
                <div className="w-full h-full relative overflow-hidden rounded-3xl">
                  <Image
                    src="/images/space_1_large.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="w-full">
                  <div className="flex gap-6 h-full items-stretch justify-between">
                    <div className="space-y-8 w-105 h-full">
                      <div className="h-75 w-full rounded-3xl relative overflow-hidden">
                        <Image
                          src="/images/space_1_small.jpg"
                          alt="Hero Background"
                          fill
                          priority
                          className="object-cover"
                        />
                      </div>
                      <div className="w-full rounded-3xl bg-primary p-6">
                        <div className="space-y-6">
                          <h3 className="text-white text-2xl leading-110 font-semibold">
                            Central Arena
                          </h3>
                          <div className="space-y-2">
                            <div className="text-white text-base leading-160 font-dm flex items-center gap-6">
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
                              >
                                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                              123 Main Street, City Center
                            </div>
                            <div className="text-white text-base leading-160 font-dm flex items-center gap-6">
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
                              >
                                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                              </svg>
                              (123) 456-7890
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-30 flex flex-col justify-between">
                      <div className="space-y-0">
                        <div className="flex items-end justify-between">
                          <div className="text-black text-[64px] leading-110 font-semibold">
                            01
                          </div>
                          <div className="text-black-400 leading-110 font-dm font-medium text-2xl mb-3">
                            /04
                          </div>
                        </div>
                        <div className="text-black-300 text-base font-dm leading-160">
                          Courts location
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 border border-primary rounded-full flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-primary"
                          >
                            <path d="m12 19-7-7 7-7" />
                            <path d="M19 12H5" />
                          </svg>
                        </div>
                        <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="28"
                            height="28"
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
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="space-y-14">
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-primary w-2 h-2 rounded-full" />
                  <div className="text-black text-base leading-160 font-dm">
                    Coaches
                  </div>
                </div>
                <h2 className="text-black text-6xl font-bold leading-110">
                  MEET OUR COACHES
                </h2>
              </div>
              <div className="grid grid-cols-3 gap-10">
                <div className="mt-14 w-full h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end">
                  <Image
                    src="/images/coach_1.png"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="relative z-10 bg-white rounded-2xl p-5">
                    <div className="space-y-2">
                      <h3 className="text-black text-xl font-semibold leading-110">
                        Coach Mia Harper
                      </h3>
                      <p className="text-black-400 font-dm text-base leading-160">
                        Great with beginners and intermediates.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end">
                  <Image
                    src="/images/coach_2.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="relative z-10 bg-white rounded-2xl p-5">
                    <div className="space-y-2">
                      <h3 className="text-black text-xl font-semibold leading-110">
                        Coach Daniel Rivera
                      </h3>
                      <p className="text-black-400 font-dm text-base leading-160">
                        Expert in youth and competitive training.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-14 w-full h-116 rounded-3xl relative overflow-hidden p-7 flex flex-col justify-end">
                  <Image
                    src="/images/coach_3.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="relative z-10 bg-white rounded-2xl p-5">
                    <div className="space-y-2">
                      <h3 className="text-black text-xl font-semibold leading-110">
                        Coach Kenji Sato
                      </h3>
                      <p className="text-black-400 font-dm text-base leading-160">
                        Focuses on fitness and smart strategies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="w-full flex justify-between gap-15">
              <div className="w-[40%]">
                <div className="h-full flex flex-col gap-10 justify-between">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary w-2 h-2 rounded-full" />
                      <div className="text-black text-base leading-160 font-dm">
                        Classes
                      </div>
                    </div>
                    <h2 className="text-black text-6xl font-bold leading-110">
                      TRAINING PROGRAMS FOR EVERY PLAYER
                    </h2>
                    <p className="text-black-400 leading-160 text-base font-dm">
                      Flexible programs designed for every age, skill level, and
                      goal—helping you grow step by step.
                    </p>
                  </div>
                  <div className="w-full h-60 rounded-3xl relative overflow-hidden">
                    <Image
                      src="/images/classes_main.jpg"
                      alt="Hero Background"
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="w-[60%]">
                <div>
                  <div className="flex items-center justify-between px-8 py-6">
                    <h3 className="text-black text-2xl font-semibold leading-110">
                      Teen Progression
                    </h3>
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
                  <div className="bg-primary rounded-3xl">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-8 py-6">
                        <h3 className="text-white text-2xl font-semibold leading-110">
                          Junior Starter
                        </h3>
                        <div className="w-10 h-10 bg-white border border-primary rounded-full flex items-center justify-center">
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
                            className="text-primary"
                          >
                            <path d="m5 12 7-7 7 7" />
                            <path d="M12 19V5" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex gap-8 px-8 pb-8">
                        <div className="min-w-68 h-45 rounded-2xl relative overflow-hidden">
                          <Image
                            src="/images/classes_jr.jpg"
                            alt="Hero Background"
                            fill
                            priority
                            className="object-cover"
                          />{" "}
                        </div>
                        <div className="flex flex-col justify-between">
                          <p className="text-white leading-160 text-base font-dm">
                            Flexible programs designed for every age, skill
                            level, and goal—helping you grow step by step.
                          </p>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <h4 className="text-white leading-160 text-base">
                                Schedule:
                              </h4>
                              <div className="space-y-1">
                                <p className="text-white leading-160 text-base font-dm">
                                  Monday & Wednesday
                                </p>
                                <p className="text-white leading-160 text-base font-dm">
                                  4:00 – 5:00 PM
                                </p>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <h4 className="text-white leading-160 text-base">
                                Level:
                              </h4>
                              <p className="text-white leading-160 text-base font-dm">
                                Advanced
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-8 py-6">
                    <h3 className="text-black text-2xl font-semibold leading-110">
                      Adult Beginner
                    </h3>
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
                  <div className="flex items-center justify-between px-8 py-6">
                    <h3 className="text-black text-2xl font-semibold leading-110">
                      Private Coaching
                    </h3>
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
                  <div className="flex items-center justify-between px-8 py-6">
                    <h3 className="text-black text-2xl font-semibold leading-110">
                      Fitness Tennis
                    </h3>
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
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="rounded-3xl relative overflow-hidden py-20">
              <Image
                src="/images/bg_form.jpg"
                alt="Hero Background"
                fill
                priority
                className="object-cover"
              />
              <div className="relative z-10 max-w-5xl mx-auto p-14 bg-white rounded-2xl">
                <div className="space-y-14">
                  <div className="space-y-4">
                    <h2 className="text-black text-6xl font-bold leading-110 text-center">
                      BOOK YOUR FIRST LESSON
                    </h2>
                    <p className="text-black-400 leading-160 text-base font-dm text-center">
                      Reserve your spot today and start swinging with
                      confidence.
                    </p>
                  </div>
                  <div className="space-y-10">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <input
                          placeholder="First Name"
                          className="w-full text-base leading-160 outline-none placeholder:text-black"
                        />
                      </div>
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <input
                          placeholder="Last Name"
                          className="w-full text-base leading-160 outline-none placeholder:text-black"
                        />
                      </div>
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <input
                          placeholder="Email"
                          className="w-full text-base leading-160 outline-none placeholder:text-black"
                        />
                      </div>
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <input
                          placeholder="Phone"
                          className="w-full text-base leading-160 outline-none placeholder:text-black"
                        />
                      </div>
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <select
                          name="Select Class"
                          className="w-full text-base leading-160 outline-none text-black-400"
                        >
                          <option value="" disabled>
                            Select Class
                          </option>
                          <option value="class-1">Class 1</option>
                        </select>
                      </div>
                      <div className="bg-primary-400 p-6 rounded-sm">
                        <div className="flex items-center justify-between gap-4">
                          <input
                            placeholder="Preferred Date & Time"
                            className="w-full text-base leading-160 outline-none placeholder:text-black"
                          />
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-primary"
                          >
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect width="18" height="18" x="3" y="4" rx="2" />
                            <path d="M3 10h18" />
                            <path d="M8 14h.01" />
                            <path d="M12 14h.01" />
                            <path d="M16 14h.01" />
                            <path d="M8 18h.01" />
                            <path d="M12 18h.01" />
                            <path d="M16 18h.01" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="font-dm text-white leading-160 text-lg flex items-center gap-4 p-2 pl-8 bg-primary rounded-full">
                        Submit
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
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
                            className="text-primary"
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
          </div>
        </section>
        <section className="pt-12 pb-20">
          <div className="container mx-auto">
            <div className="grid grid-cols-4">
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-black text-[64px] leading-110 font-semibold">
                  500+
                </h3>
                <p className="text-black-400 text-base leading-160 font-dm">
                  Students Trained
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-black text-[64px] leading-110 font-semibold">
                  15
                </h3>
                <p className="text-black-400 text-base leading-160 font-dm">
                  Years of Experience
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-black text-[64px] leading-110 font-semibold">
                  10+
                </h3>
                <p className="text-black-400 text-base leading-160 font-dm">
                  Proefessional Coaches
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-black text-[64px] leading-110 font-semibold">
                  90%
                </h3>
                <p className="text-black-400 text-base leading-160 font-dm">
                  Facility Utilization Rate
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="w-full flex justify-between gap-25">
              <div className="w-[28%]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary w-2 h-2 rounded-full" />
                    <div className="text-black text-base leading-160 font-dm">
                      Pricing Plan
                    </div>
                  </div>
                  <h2 className="text-black text-6xl font-bold leading-110">
                    CHOOSE YOUR PLAN
                  </h2>
                  <p className="text-black-400 leading-160 text-base font-dm">
                    From first-time players to future pros, we’ve got a plan
                    that fits you.
                  </p>
                </div>
              </div>
              <div className="w-[72%]">
                <div className="grid grid-cols-2 gap-10">
                  <div className="border border-black/30 rounded-3xl p-8">
                    <div className="space-y-8">
                      <div className="space-y-2">
                        <h4 className="text-black text-2xl leading-110 font-semibold">
                          Starter Plan
                        </h4>
                        <p className="text-black-300 text-base leading-160 font-dm">
                          Great for beginners with group classes, beginner court
                          access.
                        </p>
                      </div>
                      <div className="flex items-end gap-1">
                        <div className="text-black text-[64px] leading-110 font-semibold">
                          $49
                        </div>
                        <div className="text-black-300 text-base leading-160 font-dm">
                          / month
                        </div>
                      </div>
                      <div className="w-full h-px bg-black/20" />
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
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
                            className="text-primary"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-black-300 text-base leading-160 font-dm">
                            4 group classes per month
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            className="text-primary"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-black-300 text-base leading-160 font-dm">
                            Access to beginner courts
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            className="text-primary"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-black-300 text-base leading-160 font-dm">
                            Basic equipment included
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            className="text-primary"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-black-300 text-base leading-160 font-dm">
                            Free assessment session
                          </div>
                        </div>
                      </div>
                      <div className="text-white text-lg leading-160 font-dm w-full bg-primary rounded-full text-center py-4">
                        Join Now
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary rounded-3xl p-8">
                    <div className="space-y-8">
                      <div className="space-y-2">
                        <h4 className="text-white text-2xl leading-110 font-semibold">
                          Pro Plan
                        </h4>
                        <p className="text-white text-base leading-160 font-dm">
                          For serious players: unlimited classes, full court
                          access, and a custom program.
                        </p>
                      </div>
                      <div className="flex items-end gap-1">
                        <div className="text-white text-[64px] leading-110 font-semibold">
                          $89
                        </div>
                        <div className="text-white text-base leading-160 font-dm">
                          / month
                        </div>
                      </div>
                      <div className="w-full h-px bg-white/20" />
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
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
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-white text-base leading-160 font-dm">
                            4 group classes per month
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-white text-base leading-160 font-dm">
                            Access to beginner courts
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-white text-base leading-160 font-dm">
                            Basic equipment included
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <div className="text-white text-base leading-160 font-dm">
                            Free assessment session
                          </div>
                        </div>
                      </div>
                      <div className="text-primary text-lg leading-160 font-dm w-full bg-white rounded-full text-center py-4">
                        Join Now
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="py-20 w-full relative overflow-hidden rounded-3xl">
              <Image
                src="/images/bg_cta.jpg"
                alt="Hero Background"
                fill
                priority
                className="object-cover"
              />
              <div className="relative z-10 space-y-14">
                <div className="space-y-4">
                  <h2 className="max-w-228 mx-auto text-center text-white text-8xl font-bold leading-110">
                    TAKE THE FIRST STEP TODAY
                  </h2>
                  <p className="max-w-176 mx-auto text-center text-white text-base leading-160 font-dm">
                    Train with expert coaches, access world-class courts, and
                    build skills step by step, whether you’re a beginner or
                    aiming for competition.
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="font-dm text-black leading-160 text-lg flex items-center gap-4 p-2 pl-8 bg-white rounded-full">
                    Get Started Now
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
        </section>
        <section className="py-20">
          <div className="container mx-auto">
            <div className="space-y-14">
              <div className="flex items-end gap-16">
                <div className="w-1/2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary w-2 h-2 rounded-full" />
                      <div className="text-black text-base leading-160 font-dm">
                        Testimonial
                      </div>
                    </div>
                    <h2 className="text-black text-6xl font-bold leading-110">
                      WHAT PLAYERS SAY
                    </h2>
                  </div>
                </div>
                <div className="w-1/2">
                  <p className="text-right text-black-400 text-base leading-160 font-dm">
                    See how bouncy helps players build skills and confidence.
                  </p>
                </div>
              </div>
              <div className="flex items-end justify-between gap-14">
                <div className="flex-1">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-primary-400 rounded-2xl py-8 px-6">
                      <div className="space-y-20">
                        <div className="flex items-start justify-between">
                          <Image
                            src="/quotes.png"
                            alt="quotes icon"
                            width={54}
                            height={40}
                          />
                          <div className="flex items-center gap-1">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                          </div>
                        </div>
                        <div className="space-y-14">
                          <p className="text-black text-base leading-160 font-dm">
                            Bouncy made me fall in love with tennis! The coaches
                            are patient and motivating, and the classes are
                            always fun.
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full relative overflow-hidden">
                              <Image
                                src="/images/testimonial_1.jpg"
                                alt="Hero Background"
                                fill
                                priority
                                className="object-cover"
                              />
                            </div>
                            <div className="space-y-0">
                              <h4 className="text-black text-base leading-160">
                                James Grant
                              </h4>
                              <p className="text-black text-sm leading-160 font-dm">
                                College Student
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-primary-400 rounded-2xl py-8 px-6">
                      <div className="space-y-20">
                        <div className="flex items-start justify-between">
                          <Image
                            src="/quotes.png"
                            alt="quotes icon"
                            width={54}
                            height={40}
                          />
                          <div className="flex items-center gap-1">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                          </div>
                        </div>
                        <div className="space-y-14">
                          <p className="text-black text-base leading-160 font-dm">
                            The perfect place to start and grow. I improved my
                            technique and also made great friends on the court.
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full relative overflow-hidden">
                              <Image
                                src="/images/testimonial_3.jpg"
                                alt="Hero Background"
                                fill
                                priority
                                className="object-cover"
                              />
                            </div>
                            <div className="space-y-0">
                              <h4 className="text-black text-base leading-160">
                                Kale Maison
                              </h4>
                              <p className="text-black text-sm leading-160 font-dm">
                                Marketing Profesional
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-primary-400 rounded-2xl py-8 px-6">
                      <div className="space-y-20">
                        <div className="flex items-start justify-between">
                          <Image
                            src="/quotes.png"
                            alt="quotes icon"
                            width={54}
                            height={40}
                          />
                          <div className="flex items-center gap-1">
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                            <Image
                              src="/star.png"
                              alt="star icon"
                              width={18}
                              height={17}
                            />
                          </div>
                        </div>
                        <div className="space-y-14">
                          <p className="text-black text-base leading-160 font-dm">
                            Their private coaching program boosted my
                            confidence. I even joined my first tournament last
                            year thanks to Bouncy.
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full relative overflow-hidden">
                              <Image
                                src="/images/testimonial_2.jpg"
                                alt="Hero Background"
                                fill
                                priority
                                className="object-cover"
                              />
                            </div>
                            <div className="space-y-0">
                              <h4 className="text-black text-base leading-160">
                                Vera Winsley
                              </h4>
                              <p className="text-black text-sm leading-160 font-dm">
                                Software Engineer
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="w-14 h-14 border border-primary rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="m12 19-7-7 7-7" />
                      <path d="M19 12H5" />
                    </svg>
                  </div>
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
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
        </section>
      </main>
      <footer className="py-15">
        <div className="container mx-auto">
          <div className="bg-primary p-15 pb-6 rounded-4xl">
            <div className="pb-14 border-b-1 border-white/40">
              <div className="flex items-start justify-between">
                <div className="space-y-4">
                  <h3 className="max-w-98 text-white text-4xl font-semibold leading-110">
                    Stay updated with special offers from us!
                  </h3>
                  <p className="text-white text-base leading-160 font-dm">
                    Coaching for every player, at every level, in every stage of
                    the game.
                  </p>
                </div>
                <div className="w-106 rounded-full bg-white p-2 pl-6 flex items-center justify-between">
                  <input
                    placeholder="Enter your email here"
                    className="text-bases w-full flex-1 leading-160 outline-none placeholder:text-black"
                  />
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
            <div className="py-14">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-6">
                  <div className="space-y-3">
                    <h2 className="text-white text-5xl leading-110 -tracking-4 font-bold">
                      Tennova
                    </h2>
                    <p className="text-white text-base leading-160 font-dm">
                      Coaching for every player, at every level, in every stage
                      of the game.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                      <div className="text-sm text-white leading-160 font-bold">
                        FB
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                      <div className="text-sm text-white leading-160 font-bold">
                        IG
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                      <div className="text-sm text-white leading-160 font-bold">
                        YT
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-106">
                  <div className="flex items-start justify-between">
                    <div className="space-y-4">
                      <h3 className="text-white text-lg leading-160 font-dm font-bold">
                        Quick Links
                      </h3>
                      <ul className="space-y-2">
                        <li className="text-white text-base leading-160 font-dm">
                          Home
                        </li>
                        <li className="text-white text-base leading-160 font-dm">
                          About
                        </li>
                        <li className="text-white text-base leading-160 font-dm">
                          Classes
                        </li>
                        <li className="text-white text-base leading-160 font-dm">
                          Pricing
                        </li>
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-white text-lg leading-160 font-dm font-bold">
                        Contact
                      </h3>
                      <ul className="space-y-2">
                        <li className="text-white text-base leading-160 font-dm flex items-center gap-2">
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
                            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          123 Main Street, City Center
                        </li>
                        <li className="text-white text-base leading-160 font-dm flex items-center gap-2">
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
                            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                          </svg>
                          (123) 456-7890
                        </li>
                        <li className="text-white text-base leading-160 font-dm flex items-center gap-2">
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
                            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                          </svg>
                          info@bouncy.com
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t-1 border-white/40 pt-6">
              <div className="text-white text-base text-center leading-160 font-dm">
                © 2025 Bouncy. All Rights Reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
