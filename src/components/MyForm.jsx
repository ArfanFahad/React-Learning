import { useState } from "react";

export default function MyForm() {
  const [productName, setProductName] = useState("");
  const [productInfo, setProductInfo] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "productName") {
      setProductName(value);
    } else if (name === "productInfo") {
      setProductInfo(value);
    }
  };

  return (
    <div>
      <h1 className="bg-blue-400 text-center font-extralight">
        Product Form Real Time
      </h1>

      <form className="bg-blue-300 mt-5 p-4 flex flex-col gap-8">
        <label>
          Enter Product Name:{" "}
          <input
            name="productName"
            onChange={handleChange}
            value={productName}
            type="text"
            className="border-1 outline-0"
          />
        </label>

        <label>
          Enter Product Info:{" "}
          <textarea
            name="productInfo"
            onChange={handleChange}
            value={productInfo}
            className="border-1 outline-0"
          ></textarea>
        </label>
        <button
          type="submit"
          className="
          text-left 
          pl-2 pr-2 
          pt-3 pb-3 
          bg-blue-700
          text-white
           hover:bg-blue-600 
           duration-300 
           cursor-pointer"
        >
          Submit
        </button>
      </form>

      <br />
      <br />
      <br />

      <p className="bg-red-300 text-3xl p-2">Product Name: {productName} </p>
      <br />
      <p className="bg-red-300 text-3xl p-2">Product Info: {productInfo} </p>
    </div>
  );
}
