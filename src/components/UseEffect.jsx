import { useEffect, useState } from "react";

export default function UseEffect() {
  const [product, setProducts] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/v1/product/allProducts`
        );
        if (!response.ok) throw new Error("Error occured");
        const productData = await response.json();
        console.log("API Response: ", productData);
        setProducts(productData);
      } catch (error) {
        console.error(error);
      }
    };

    getData();
  }, []);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {product.map((myProduct) => {
        return (
          <div>
            <div
              key={myProduct.id}
              className="bg-gray-800 text-white p-4 rounded-lg shadow-md hover:shadow-xl"
            >
              <img
                src={myProduct.imageUrl}
                className="w-full h-40 object-cover rounded-md"
              />
            </div>
            <h2 className="text-lg font-bold mt-2">{myProduct.name}</h2>
            <p className="text-sm">{myProduct.description}</p>
            <p className="mt-2 text-lg font-semibold">
              Price: {myProduct.price}
            </p>
            <p className="text-sm">Stock: {myProduct.stock}</p>
            <button className="mt-3 px-4 py-2 bg-blue-800 rounded-md hover:bg-blue-900 cursor-pointer duration-300">
              Add to cart
            </button>
          </div>
        );
      })}
    </div>
  );
}
