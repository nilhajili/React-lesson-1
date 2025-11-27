import { useEffect, useState } from "react";
import Card from "./companents1/Card";
import Loading from "./companents1/Loading";
const App = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const getAllProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://ilkinibadov.com/api/v1/products");
      const data = await res.json();
      setProducts(data?.products || []); 
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const searchProducts = async () => {
    if (!searchTerm.trim()) {
      getAllProducts(); 
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `https://ilkinibadov.com/api/v1/search?searchterm=${searchTerm}`
      );
      const data = await res.json();
      setProducts(data?.products || []);
    } catch (error) {
      console.log( error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getAllProducts();
  }, [])
  useEffect(() => {
    console.log(products);
  }, [products]);

  return (
    <div className="w-full min-h-screen flex flex-col items-center p-5">
      <input type="text" placeholder="Search product" className="border border-gray-400 px-3 py-2 rounded mb-5 w-80" onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => e.key === "Enter" && searchProducts()}/>
      <button onClick={searchProducts} className="px-5 py-2 bg-blue-600 text-white rounded mb-5">Search</button>
      {loading && <Loading />}
      <div className="w-full flex flex-wrap gap-4 justify-center">
        {products.map((product) => (<Card key={product._id} product={product} />))}
      </div>
    </div>
  )
}

export default App;
