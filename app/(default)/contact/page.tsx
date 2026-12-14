import Image from "next/image";

import Logo from "@/components/ui/logo";
import envelopeLogo from "@/public/images/envelope.png";
import githubLogo from "@/public/images/github.png";
import linkedinLogo from "@/public/images/linkedin.png";

export const metadata = {
  title: "Guido Santillan | Contact",
};

export default function Contact() {
  return (
    <>
      <header className="fixed z-30 w-full transition duration-300 ease-in-out">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex h-16 items-center justify-between md:h-20">
            <div className="mr-4 shrink-0">
              <Logo />
            </div>
          </div>
        </div>
      </header>

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pt-32 pb-10 md:pt-40 md:pb-12">
            <div className="mx-auto max-w-3xl pb-10 text-center md:pb-12">
              <h1 className="h1 mb-8">Let's Build Something Extraordinary</h1>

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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
