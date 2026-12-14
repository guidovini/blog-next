import AOSInit from "@/components/aos-init";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AOSInit />
      <main className="grow">{children}</main>
    </>
  );
}
