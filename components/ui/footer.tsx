import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-gray-600 sm:px-6">
        <p className="mb-2">
          © Guido Santillan ·{" "}
          <Link className="underline hover:text-gray-900" href="/privacy">
            Privacy
          </Link>
        </p>
        <p>
          Static site, built with Next.js and Tailwind CSS. No cookies, no tracking.{" "}
          <a
            className="underline hover:text-gray-900"
            href="https://github.com/guidovini/blog-next"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source on GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
