"use client";

import { Transition } from "@headlessui/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

import AiImg from "@/public/images/ai.jpg";
import DevImg from "@/public/images/dev.png";
import RoboticsImg from "@/public/images/robotics.png";

const goals: { title: string; text: string; icon: React.ReactNode; image: StaticImageData; alt: string }[] = [
  {
    title: "Coding",
    text: "Powers the digital world, enabling the creation of applications and systems that drive virtually every aspect of modern life.",
    icon: (
      <path d="M11.953 4.29a.5.5 0 00-.454-.292H6.14L6.984.62A.5.5 0 006.12.173l-6 7a.5.5 0 00.379.825h5.359l-.844 3.38a.5.5 0 00.864.445l6-7a.5.5 0 00.075-.534z" />
    ),
    image: DevImg,
    alt: "coding",
  },
  {
    title: "Robotics",
    text: "Transforms industries by automating tasks, increasing efficiency, and expanding the possibilities of human-machine collaboration.",
    icon: (
      <path
        d="M11.854.146a.5.5 0 00-.525-.116l-11 4a.5.5 0 00-.015.934l4.8 1.921 1.921 4.8A.5.5 0 007.5 12h.008a.5.5 0 00.462-.329l4-11a.5.5 0 00-.116-.525z"
        fillRule="nonzero"
      />
    ),
    image: RoboticsImg,
    alt: "robotics ",
  },
  {
    title: "AI",
    text: "Revolutionize decision-making, unlock insights, and automate complex processes across a wide range of sectors.",
    icon: (
      <path
        d="M11.334 8.06a.5.5 0 00-.421-.237 6.023 6.023 0 01-5.905-6c0-.41.042-.82.125-1.221a.5.5 0 00-.614-.586 6 6 0 106.832 8.529.5.5 0 00-.017-.485z"
        fill="#191919"
        fillRule="nonzero"
      />
    ),
    image: AiImg,
    alt: "artifial intelligence",
  },
];

export default function FeaturesGoals() {
  const [tab, setTab] = useState(0);

  const tabs = useRef<HTMLDivElement>(null);

  // A leaving tab turns absolute, so the wrapper keeps the visible image's height to avoid a jump.
  const heightFix = () => {
    if (tabs.current && tabs.current.parentElement)
      tabs.current.parentElement.style.height = `${tabs.current.clientHeight}px`;
  };

  useEffect(() => {
    heightFix();
  }, []);

  return (
    <section className="relative mb-16">
      <div className="pointer-events-none absolute inset-0 mb-16 bg-gray-100" aria-hidden="true"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-20">
          <div className="mx-auto max-w-3xl text-left">
            <h1 className="h2 mb-4">My Goal</h1>

            <p className="mb-12 text-xl text-gray-600">
              To strategically merge technical knowledge from Software Engineering, Robotics, and AI-Driven platforms,
              enabling the development of cutting-edge products and solutions.
            </p>
          </div>

          <div className="md:grid md:grid-cols-12 md:gap-6">
            <div
              className="mx-auto max-w-xl md:col-span-7 md:mt-3 md:w-full md:max-w-none lg:col-span-6"
              data-aos="fade-right"
            >
              <div className="mb-8 md:mb-0">
                {goals.map((goal, index) => (
                  <button
                    key={goal.title}
                    className={`mb-3 flex items-center rounded-sm border p-5 text-left text-lg transition duration-300 ease-in-out ${
                      tab !== index
                        ? "border-gray-200 bg-white shadow-md hover:shadow-lg"
                        : "border-transparent bg-gray-200"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      setTab(index);
                    }}
                  >
                    <div>
                      <div className="mb-1 leading-snug font-bold tracking-tight">{goal.title}</div>
                      <div className="text-gray-600">{goal.text}</div>
                    </div>
                    <div className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                      <svg className="h-3 w-3 fill-current" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                        {goal.icon}
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mx-auto mb-8 max-w-xl md:order-1 md:col-span-5 md:mb-0 md:w-full md:max-w-none lg:col-span-6">
              <div className="transition-all">
                <div className="relative flex flex-col text-center lg:text-right" data-aos="zoom-y-out" ref={tabs}>
                  {goals.map((goal, index) => (
                    <Transition
                      key={goal.title}
                      as="div"
                      show={tab === index}
                      className="w-full"
                      enter="transition ease-in-out duration-700 transform order-first"
                      enterFrom="opacity-0 translate-y-16"
                      enterTo="opacity-100 translate-y-0"
                      leave="transition ease-in-out duration-300 transform absolute"
                      leaveFrom="opacity-100 translate-y-0"
                      leaveTo="opacity-0 -translate-y-16"
                      beforeEnter={() => heightFix()}
                      unmount={false}
                    >
                      <div className="relative inline-flex flex-col">
                        <Image
                          className="mx-auto rounded-sm md:max-w-none"
                          src={goal.image}
                          width={500}
                          height={375}
                          alt={goal.alt}
                        />
                      </div>
                    </Transition>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
