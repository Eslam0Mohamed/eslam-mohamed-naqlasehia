export default function ProductCard({ product }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-200 flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain p-4"
      />
      <div className="flex flex-col flex-grow px-4 pb-4">
        <h3 className="text-gray-800 dark:text-gray-100 font-medium text-sm mb-2 flex-grow">
          {product.title}
        </h3>

        <h2 className="bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 mb-2 py-1 rounded-md">
          {product.category}
        </h2>

        <p className="text-green-600 dark:text-green-400 font-bold text-lg mb-3">
          {product.price} EGP
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm transition dark:bg-blue-500 dark:hover:bg-blue-600">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
