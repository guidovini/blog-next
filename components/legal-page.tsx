import { notFound } from "next/navigation";

import { CustomMDX } from "@/components/mdx/mdx";
import { getLegalPage } from "@/components/mdx/utils";
import PageIllustration from "@/components/page-illustration";
import PostDate from "@/components/post-date";

export default function LegalPage({ slug }: { slug: string }) {
  const page = getLegalPage(slug);

  if (!page) {
    notFound();
  }

  const { metadata, content } = page;

  return (
    <section className="relative">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl">
            {/* Page header */}
            <div className="pb-10 text-center">
              <h1 className="mb-5 border-y text-4xl font-bold [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] md:text-5xl">
                {metadata.title}
              </h1>
              {metadata.publishedAt && (
                <p className="text-sm text-gray-500">
                  Last updated <PostDate dateString={metadata.publishedAt} />
                </p>
              )}
            </div>

            {/* Page content */}
            <div className="prose prose-headings:scroll-mt-24 prose-headings:font-bold prose-headings:text-gray-900 prose-h2:text-xl prose-a:font-medium prose-a:text-blue-500 prose-a:no-underline hover:prose-a:underline prose-strong:font-medium prose-strong:text-gray-900 max-w-none text-gray-700">
              <CustomMDX source={content} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
