import Image from "next/image";

import Header from "@/components/ui/header";
import envelopeLogo from "@/public/images/envelope.png";
import githubLogo from "@/public/images/github.png";
import linkedinLogo from "@/public/images/linkedin.png";

export const metadata = {
  title: "Guido Santillan | Contact",
};

export default function Contact() {
  return (
    <>
      <Header />

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pt-32 pb-10 md:pt-40 md:pb-12">
            <div className="mx-auto max-w-3xl pb-10 text-center md:pb-12">
              <h1 className="h1 mb-4">Say hello</h1>
              <p className="mb-8 text-xl text-gray-600">Email is the fastest way to reach me.</p>

              <div className="flex content-center justify-center">
                <a href="https://github.com/guidovini" target="_blank" rel="noopener noreferrer">
                  <Image
                    src={githubLogo}
                    width={175}
                    height={175}
                    className="p-8 opacity-40 hover:opacity-70"
                    alt="github logo"
                  />
                </a>

                <a href="https://www.linkedin.com/in/guidovini/" target="_blank" rel="noopener noreferrer">
                  <Image
                    src={linkedinLogo}
                    width={175}
                    height={175}
                    className="p-8 opacity-40 hover:opacity-70"
                    alt="linkedin logo"
                  />
                </a>

                <a href="mailto:info@guidosantillan.com" className="mt-0 md:mt-2">
                  <Image
                    src={envelopeLogo}
                    width={200}
                    height={200}
                    className="p-8 opacity-40 hover:opacity-70"
                    alt="mail logo"
                  />
                </a>
              </div>

              <p className="mt-4 text-[1.375rem] text-gray-600">In Berlin? Happy to grab a coffee ☕</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
