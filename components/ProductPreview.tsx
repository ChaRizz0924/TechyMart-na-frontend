import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    image: "/headphones.avif",
    description: "High-fidelity sound with noise cancellation and long battery life.",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 3199,
    image: "/keyboard.avif",
    description: "RGB backlit keyboard with premium tactile switches for productivity.",
  },
  {
    id: 3,
    name: "Smartwatch Series X",
    price: 2999,
    image: "/smartwatch.avif",
    description: "Stay connected with fitness tracking and sleek modern design.",
  },
  {
    id: 4,
    name: "Laptop A15",
    price: 44999,
    image: "/laptop.avif",
    description: "Improve your production in life with electronics you can carry.",
  },
   {
    id: 5,
    name: "Powerbank 10000mAh",
    price: 1499,
    image: "/powerbank.avif",
    description: "Stay connected when it matters most. Power-on-the-go",
  },
    {
    id: 6,
    name: "Tablet Pro 11",
    price: 22999,
    image: "/tablet.avif",
    description: "Your world at your fingertips. Bridge the gap between phone and laptop.",
  },
];

export default function ProductsPreview() {
  return (
    <section className="py-20 bg-white" id="products">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-10">
          Featured Products
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-56 object-cover"
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold mb-1">{product.name}</CardTitle>
                <p className="text-gray-500 text-sm mb-3">{product.description}</p>
                <p className="text-blue-600 font-bold text-lg">₱{product.price.toLocaleString()}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
