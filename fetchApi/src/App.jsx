import React, { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import ProductCard from "./components/productCard/productCard.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      console.log(data);
      setProducts(data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // 👇 Return must be inside App()
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center mt-20">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
        <h1 className="text-3xl font-bold text-center">Loading...</h1>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      
      <div className="grid grid-cols-1  gap-6 p-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
       <Footer/>
    </>
  );
}

export default App;
