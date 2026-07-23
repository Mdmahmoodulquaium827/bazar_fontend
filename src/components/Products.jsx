import React, { useState, useEffect } from 'react'
import ProductCardBtn from "../components/ProductCardBtn";
import Footer from "../components/Footer";



export default function Products({ product, cart, setCart }) {

    const [category, setCategory] = useState("all");
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 16;

    useEffect(() => {
  fetch("https://dummyjson.com/products?limit=100")
    .then((response) => response.json())
    .then((data) => {
      setProducts(data.products);
    });
}, []);



const filteredProducts = products.filter((item) => {

  const matchesCategory =
    category === "all" || item.category === category;

  const matchesSearch =
    item.title.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});

const lastProductIndex = currentPage * productsPerPage;

const firstProductIndex =
  lastProductIndex - productsPerPage;

const currentProducts = filteredProducts.slice(
  firstProductIndex,
  lastProductIndex
);

const totalPages = Math.ceil(
  filteredProducts.length / productsPerPage
);

const categories = [
  "all",
  ...new Set(products.map((item) => item.category))
];



  return (
    <div className="mt-35 w-screen ">
      <div className="flex items-center justify-center border border-gray-300 rounded-full py-2 px-4  mx-[160px] hover:scale-105 transition duration-300 shadow w-[900px]">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 ml-3 outline-none bg-transparent text-gray-700 placeholder-gray-400"
        />

    <button onClick={() => {setSearchTerm(search);
    setCurrentPage(1);
    }} className="bg-green-700 hover:bg-green-600 text-white px-5 py-2 rounded-full transition duration-300 shadow">
            Search
    </button>

    </div>
        <h3 className="text-2xl text-green-900 text-center font-bold mt-15 mb-8">Filter by Categories</h3>
        <div className="flex justify-center flex-wrap gap-4 mt-10">

    {categories.map((item) => (
        <button
        key={item}
        onClick={() => {
        setCategory(item);
        setCurrentPage(1);
        }}
        className="px-6 py-2 bg-gradient-to-r from-green-900 to-green-500 text-white rounded-full hover:from-green-600 hover:to-green-600 shadow-lg hover:shadow-black/80"
        >
        {item}
        </button>
    ))}

    </div>
   
     <section >
            <div>
                <h3 className="text-4xl text-green-900 text-center font-bold mt-15 mb-8">Available Products</h3>
            </div>
            <div className="container mx-auto px-12 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {currentProducts.map((item) => (
                <div
                    key={item.id}
                    className="border border-gray-300 rounded-xl p-5 h-[330px] flex flex-col justify-between hover:scale-105 transition duration-300 shadow"
                >
                    <img
                    className="h-38 w-38 mx-auto object-contain"
                    src={item.thumbnail}
                    alt={item.title}
                    />

                    <div>
                    <p className="text-md text-gray-700 h-14 font-bold">
                        {item.title}
                    </p>

                    <p className="text-gray-500">
                        ${item.price}
                    </p>

                    <ProductCardBtn
                        product={{
                        id: item.id,
                        name: item.title,
                        price: item.price,
                        image: item.thumbnail
                        }}
                        cart={cart}
                        setCart={setCart}
                    />
                    </div>
                </div>
                ))}
                </div>

                                {/* Pagination */}
                <div className="flex justify-center gap-3 mb-10">

                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-4 py-2 rounded-lg ${
                        currentPage === index + 1
                        ? "bg-green-900 text-white"
                        : "bg-gray-200 text-black hover:bg-green-600 hover:text-white"
                    }`}
                    >
                    {index + 1}
                    </button>
                ))}

                </div>
        </section>

        

    <Footer />
    </div>
  )
}
