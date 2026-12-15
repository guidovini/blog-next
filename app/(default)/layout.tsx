import AOSInit from "@/components/aos-init";
import Footer from "@/components/ui/footer";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AOSInit />
      <main className="grow">{children}</main>
      <Footer />
    </>
  );
}
