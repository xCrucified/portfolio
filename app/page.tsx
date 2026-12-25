import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import Main from "@/components/shared/main";

export default function Home() {
  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
