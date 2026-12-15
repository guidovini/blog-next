import Header from "@/components/ui/header";

export const metadata = {
  title: "Guido Santillan | Privacy",
};

export default function Privacy() {
  return (
    <>
      <Header />

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl pt-32 pb-12 md:pt-40 md:pb-20">
            <h1 className="h1 mb-12 text-center">Privacy</h1>

            <div className="space-y-10 text-lg text-gray-600">
              <div>
                <h2 className="h4 mb-3 text-gray-900">Who runs this site</h2>
                <p>
                  Guido Santillan, Berlin, Germany. Email:{" "}
                  <a className="underline" href="mailto:info@guidosantillan.com">
                    info@guidosantillan.com
                  </a>
                  . This is a personal site; it sells nothing and offers no services.
                </p>
              </div>

              <div>
                <h2 className="h4 mb-3 text-gray-900">What this site collects</h2>
                <p>
                  Nothing on its own. There are no cookies, no analytics, no tracking, no forms and no embedded content
                  from other sites. Fonts are served from this site.
                </p>
              </div>

              <div>
                <h2 className="h4 mb-3 text-gray-900">Hosting</h2>
                <p className="mb-4">
                  The site is hosted by Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA. When you open a
                  page, Netlify&apos;s servers record technical details of the request, such as your IP address, the
                  page, the time, and your browser and device type. This is needed to deliver the site and keep it
                  secure, which is my legitimate interest (Art. 6(1)(f) GDPR).
                </p>
                <p className="mb-4">
                  Netlify processes this data on my behalf. It may be processed in the USA: Netlify states that it is
                  certified under the EU-US Data Privacy Framework and uses the European Commission&apos;s Standard
                  Contractual Clauses. Netlify keeps these logs as long as it needs them for these purposes; it does not
                  publish a fixed period.
                </p>
                <p>
                  Details are in{" "}
                  <a
                    className="underline"
                    href="https://www.netlify.com/privacy/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Netlify&apos;s privacy statement
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="h4 mb-3 text-gray-900">Email</h2>
                <p>
                  If you email me, I use your address and message only to reply (Art. 6(1)(b) and (f) GDPR), and I
                  delete them when the conversation no longer needs them. My email provider stores the messages for me.
                </p>
              </div>

              <div>
                <h2 className="h4 mb-3 text-gray-900">Your rights</h2>
                <p>
                  You can ask me what data about you I hold, and have it corrected, deleted or its use restricted, and
                  you can object to its use (Art. 15–18 and 21 GDPR). Email me for any of these. You can also complain
                  to a data protection authority, for example the Berlin Commissioner for Data Protection and Freedom of
                  Information (Art. 77 GDPR).
                </p>
              </div>

              <p className="text-base">Last updated: December 2026</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
