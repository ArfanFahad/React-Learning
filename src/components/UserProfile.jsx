import { useState } from "react";

export default function UserProfile() {
  const [property, setProperty] = useState({
    Name: "",
    Designation: "",
    BloodGroup: "",
    Country: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setProperty({
      ...property,
      [name]: value,
    });
  }

  return (
    <div>
      <input
        name="Name"
        style={{ border: "1px solid black" }}
        value={property.Name}
        onChange={handleChange}
        placeholder="Enter Name"
      />

      <input
        name="Designation"
        style={{ border: "1px solid black" }}
        value={property.Designation}
        onChange={handleChange}
        placeholder="Enter Designation"
      />

      <input
        name="BloodGroup"
        style={{ border: "1px solid black" }}
        value={property.BloodGroup}
        onChange={handleChange}
        placeholder="Enter Blood Group"
      />

      <input
        name="Country"
        style={{ border: "1px solid black", padding: "0.2rem" }}
        value={property.Country}
        onChange={handleChange}
        placeholder="Enter Country"
      />

      <pre>{JSON.stringify(property, null, 2)}</pre>
    </div>
  );
}
