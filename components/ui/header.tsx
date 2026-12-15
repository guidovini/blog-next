import Logo from "@/components/ui/logo";

export default function Header() {
  return (
    <header className="fixed z-30 w-full transition duration-300 ease-in-out">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex h-16 items-center justify-between md:h-20">
          <div className="mr-4 shrink-0">
            <Logo />
          </div>
        </div>
      </div>
    </header>
  );
}
