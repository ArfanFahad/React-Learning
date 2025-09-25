import { useState } from "react";

export default function MultiInputForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      return { ...prevData, [name]: value };
    });
  };

  return (
    <div>
      <div className="bg-blue-500 p-2 text-center text-2xl font-mono">
        <p>User Info</p>
      </div>

      <form className="flex flex-col p-4 gap-6 border bg-gray-400 mt-5">
        <label>
          First Name:
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            className="border-1 ml-4 outline-0"
            onChange={handleChange}
          />
        </label>
        <label>
          Last Name:
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            className="border-1 ml-4 outline-0"
            onChange={handleChange}
          />
        </label>
        <label>
          Email:
          <input
            type="text"
            name="email"
            value={formData.email}
            className="border-1 ml-4 outline-0"
            onChange={handleChange}
          />
        </label>
      </form>

      <br />
      <br />

      <div className="flex flex-col gap-4 border-1 p-4 bg-gray-400 ">
        <p className="bg-blue-500 p-2 text-center font-mono text-2xl">OUTPUT</p>
        <p>First Name: {formData.firstName}</p>
        <p>Last Name: {formData.lastName}</p>
        <p>Email: {formData.email}</p>
      </div>
    </div>
  );
}
