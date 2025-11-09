import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ProductsPreview from "@/components/ProductPreview";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <ProductsPreview />
      <Footer />
    </main>
  );
}
