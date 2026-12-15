"use client";

import Image from "next/image";
import { useState } from "react";

import AiImg from "@/public/images/ai.jpg";
import DevImg from "@/public/images/dev.png";
import RoboticsImg from "@/public/images/robotics.png";

const goals = [
  {
    title: "Coding",
    text: "What I do every day: six years of production React and TypeScript, from property-management software to AI products for biology.",
    icon: (
      <path d="M11.953 4.29a.5.5 0 00-.454-.292H6.14L6.984.62A.5.5 0 006.12.173l-6 7a.5.5 0 00.379.825h5.359l-.844 3.38a.5.5 0 00.864.445l6-7a.5.5 0 00.075-.534z" />
    ),
    image: DevImg,
    alt: "coding",
  },
  {
    title: "Robotics",
    text: "Where I started: a mechatronics degree, and a thesis in Germany testing vehicle models in real time on simulated hardware.",
    icon: (
      <path
        d="M11.854.146a.5.5 0 00-.525-.116l-11 4a.5.5 0 00-.015.934l4.8 1.921 1.921 4.8A.5.5 0 007.5 12h.008a.5.5 0 00.462-.329l4-11a.5.5 0 00-.116-.525z"
        fillRule="nonzero"
      />
    ),
    image: RoboticsImg,
    alt: "robotics",
  },
  {
    title: "AI",
    text: "Where I'm heading: from the PyTorch Scholarship Challenge in 2018 to the web apps where scientists run AI models today.",
    icon: (
      <path
        d="M11.334 8.06a.5.5 0 00-.421-.237 6.023 6.023 0 01-5.905-6c0-.41.042-.82.125-1.221a.5.5 0 00-.614-.586 6 6 0 106.832 8.529.5.5 0 00-.017-.485z"
        fill="#191919"
        fillRule="nonzero"
      />
    ),
    image: AiImg,
    alt: "artificial intelligence",
  },
];

export default function FeaturesGoals() {
  const [tab, setTab] = useState(0);

  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 bg-gray-100" aria-hidden="true"></div>
      <div className="absolute right-0 left-0 m-auto h-20 w-px -translate-y-1/2 bg-gray-200 p-px"></div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 pb-12 md:pt-20 md:pb-20">
          <div className="mx-auto max-w-3xl text-left">
            <h2 className="h2 mb-4">My Goal</h2>

            <p className="mb-12 text-xl text-gray-600">
              To bring together what I know from software, robotics and AI in the products I build.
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
                    className={`mb-3 flex items-center rounded-sm border p-5 text-left text-lg tracking-normal transition duration-300 ease-in-out ${
                      tab !== index
                        ? "border-gray-200 bg-white shadow-md hover:shadow-lg"
                        : "border-transparent bg-gray-200"
                    }`}
                    aria-pressed={tab === index}
                    onClick={() => setTab(index)}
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
              {/* All images share one grid cell, so switching tabs only fades them and never changes the height. */}
              <div className="grid" data-aos="zoom-y-out">
                {goals.map((goal, index) => (
                  <Image
                    key={goal.title}
                    className={`col-start-1 row-start-1 mx-auto rounded-sm transition-opacity duration-500 ease-in-out lg:mr-0 ${
                      tab === index ? "opacity-100" : "opacity-0"
                    }`}
                    src={goal.image}
                    width={500}
                    height={375}
                    alt={tab === index ? goal.alt : ""}
                    aria-hidden={tab !== index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
