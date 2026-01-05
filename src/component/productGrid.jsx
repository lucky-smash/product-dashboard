
// import ProductCard from "./productCard"

// function ProductGrid({products}) {
//     console.log("Products in grid:", products);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
//         {products.map ((product)=>(

//             <ProductCard key={product.id} product={product}/>

//         ))}
//     </div>
//   )
// }

// export default ProductGrid


import ProductCard from "./productCard";

function ProductGrid({ products, onEdit }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
