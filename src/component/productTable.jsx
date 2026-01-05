// import React from 'react'

// function ProductTable({products}) {
//   return (
//     <div>
//       <table className="w-full border bg-white">
//         <thead className="bg-gray-400">
//           <tr>
//             <th className="border p-2">Name</th>
//             <th className="border p-2">Price</th>
//             <th className="border p-2">Category</th>
//             <th className="border p-2">Stock</th>
//           </tr>
//         </thead>
//         <tbody>
//           {products.map((product) => (
//             <tr key={product.id}>
//               <td className="border p-2">{product.name}</td>
//               <td className="border p-2">₹ {product.price}</td>
//               <td className="border p-2">{product.category}</td>
//               <td className="border p-2">{product.stock}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   )
// }

// export default ProductTable

function ProductTable({ products, onEdit }) {
  return (
    <div className="overflow-x-auto">
      <table className="border bg-white">
        <thead className="bg-gray-400">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border p-2">{product.name}</td>
              <td className="border p-2">₹ {product.price}</td>
              <td className="border p-2">{product.category}</td>
              <td className="border p-2">{product.stock}</td>
              <td className="border p-2">
                <button onClick={() => onEdit(product)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
