// import ProductGrid from "./component/productGrid";
// import ProductTable from "./component/productTable";
// import { useEffect, useState } from "react";
// import "./App.css";
// import { initialProducts } from "./data/initialProducts";

// function App() {
//   const [products, setProducts] = useState(initialProducts);
//   const [view, setView] = useState("grid");
//   const [search, setSearch] = useState("");
//   const [debounceSearch, setdebounceSearch] = useState("")

//   //add and edit feature
  



//   //debounceSearch(500ms delay on every keypress)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setdebounceSearch(search)
//     }, 500);

//     return () => clearTimeout(timer);//Bounce → repeated signals || De-bounce → remove repeated signals
//   }, [search])
  

//   //search feature
//   const filteredProducts = products.filter((product) =>
//     product.name.toLowerCase().includes(debounceSearch.toLowerCase()) ||   product.category.toLowerCase().includes(debounceSearch.toLowerCase())
//   //include returns true if match else returns false
//   );
//   return (
//     <>
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <div className="min-h-screen bg-gray-100 p-6">
//         <h1 className="text-2xl font-bold mb-6">Product Dashboard</h1>
//         <div className="flex gap-2 mb-4">
//           <button
//             className="bg-black text-bold border text-white cursor-pointer"
//             onClick={() => setView("grid")}
//           >
//             Grid
//           </button>
//           <button
//             className="bg-black text-bold border text-white cursor-pointer"
//             onClick={() => setView("table")}
//           >
//             Table
//           </button>
//         </div>

//         {view === "grid" ? (
//           <ProductGrid products={filteredProducts} />
//         ) : (
//           <ProductTable products={filteredProducts} />
//         )}
//       </div>
//     </>
//   );
// }

// export default App;



import ProductGrid from "./component/productGrid";
import ProductTable from "./component/productTable";
import ProductForm from "./component/ProductForm";
import { useEffect, useState } from "react";
import { initialProducts } from "./data/initialProducts";
import "./App.css";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  // filter
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(debounceSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(debounceSearch.toLowerCase())
  );

  // ADD / EDIT logic
  const handleSaveProduct = (NewProduct) => {
    if (NewProduct.id) {
      // edit
      setProducts(products.map((product) => (product.id === NewProduct.id ? NewProduct : product)));//if this condition is true, it means we are editing an existing product
    } else {
      // add
      setProducts([...products, { ...NewProduct, id: Date.now() }]);// ✅ ID logic - we cant take time.now as in js time needs reference time alone cannot justify uniqueness as it dont know of which day of time 
    }
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Product Dashboard</h1>

      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ProductForm
        onSave={handleSaveProduct}
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <div className="flex gap-2 mb-4">
        <button
          className="bg-black text-white px-3 py-1"
          onClick={() => setView("grid")}
        >
          Grid
        </button>
        <button
          className="bg-black text-white px-3 py-1"
          onClick={() => setView("table")}
        >
          Table
        </button>
      </div>

      {view === "grid" ? (
        <ProductGrid
          products={filteredProducts}
          onEdit={setEditingProduct}
        />
      ) : (
        <ProductTable
          products={filteredProducts}
          onEdit={setEditingProduct}
        />
      )}
    </div>
  );
}

export default App;

