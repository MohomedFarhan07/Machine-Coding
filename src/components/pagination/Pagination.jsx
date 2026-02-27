import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const LIMIT = 10;

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [products, setProducts] = useState([]);
  const [noOfPage, setNoOfPages] = useState(0);

  const fetchProducts = async () => {
    const data = await fetch(
      `https://dummyjson.com/products?limit=${LIMIT}&skip=${currentPage * LIMIT}&select=title,price,description,thumbnail,discountPercentage`,
    );
    const json = await data.json();
    setProducts(json.products);
    setNoOfPages(Math.ceil(json.total / LIMIT));
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);

  return (
    <div>
      <div className="flex flex-wrap">
        {products.map((product) => (
          <ProductCard key={product.id} data={product} />
        ))}
      </div>
      <div className="p-10">
        {currentPage > 0 && (
          <span
            className="text-xl p-2 border border-solid border-gray-400 m-2 cursor-pointer"
            onClick={() => setCurrentPage((currentPage) => currentPage - 1)}
          >
            Prev
          </span>
        )}
        {[...Array(noOfPage || 0).keys()].map((pN) => (
          <span
            onClick={() => setCurrentPage(pN)}
            className={
              "text-xl p-2 border border-solid border-gray-400 m-2 cursor-pointer" +
              (pN == currentPage && "font-bold bg-black text-white")
            }
            key={pN}
          >
            {pN + 1}
          </span>
        ))}
        {currentPage + 1 < noOfPage && (
          <span
            className="text-xl p-2 border border-solid border-gray-400 m-2 cursor-pointer"
            onClick={() => setCurrentPage((currentPage) => currentPage + 1)}
          >
            Next
          </span>
        )}
      </div>
    </div>
  );
};

export default Pagination;
