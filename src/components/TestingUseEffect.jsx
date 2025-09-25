import { useState, useEffect } from "react";

export default function TestingUseEffect() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/v1/product/allProducts");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching data: ", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product List</h1>
      <table className="min-w-full border border-gray-300 text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Description</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Stock</th>
            <th className="px-4 py-2 border">Image URL</th>
            <th className="px-4 py-2 border">Category</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-4 py-2 border">{user.name}</td>
              <td className="px-4 py-2 border">{user.description}</td>
              <td className="px-4 py-2 border">{user.price}</td>
              <td className="px-4 py-2 border">{user.stock}</td>
              <td className="px-4 py-2 border">{user.imageUrl}</td>
              <td className="px-4 py-2 border">{user.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
