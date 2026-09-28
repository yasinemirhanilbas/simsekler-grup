import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SektorlerBentoGrid from "@/components/SektorlerBentoGrid";
import SayilarlaBiz from "@/components/SayilarlaBiz";
import HakkimizdaOzeti from "@/components/HakkimizdaOzeti";
import Iletisim from "@/components/Iletisim";
import Footer from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Header />
      <main id="ana-icerik">
        <Hero />
        <SektorlerBentoGrid />
        <SayilarlaBiz />
        <HakkimizdaOzeti />
        <Iletisim />
      </main>
      <Footer />
    </>
  );
}
