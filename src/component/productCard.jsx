// import React from 'react'

// function ProductCard({ product }) {
//     return (
//         <div className="border p-4 rounded bg-white shadow">
//         <h3 className="font-semibold text-lg">{product.name}</h3>
//         <p className="text-gray-700">₹ {product.price}</p>
//         <p className="text-sm text-gray-500">{product.category}</p>
//         <p className="text-sm text-gray-500">{product.description}</p>
//       </div>
//     );
//   }
  
// export default ProductCard

 function ProductCard({ product, onEdit }) {
  return (
    <div className="border p-4 rounded bg-white">
      <h3 className="font-bold">{product.name}</h3>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <p className="text-sm text-gray-500">{product.description}</p>

      <button
        className="border px-2 mt-2 cursor-pointer bg-blue-500 text-white hover:bg-blue-600 "
        onClick={() => onEdit(product)}
      >
        Edit
      </button>
    </div>
  );
}

export default ProductCard;
