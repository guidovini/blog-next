import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-32 pb-12 text-center sm:px-6 md:pt-40">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link href="/" className="btn mt-8 bg-gray-800 text-gray-200 hover:bg-gray-900">
        Go back home
      </Link>
    </section>
  );
}
