import { useState } from "react";

export default function UseState() {
  const [user, setUser] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(user);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Name: </label>
        <input
          type="text"
          name=""
          id=""
          className="border-2"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <br />
        <p>Output: {user}</p>
        <br />

        <button type="submit" className="border-2 py-2 px-4">
          Submit
        </button>
      </form>
    </div>
  );
}
