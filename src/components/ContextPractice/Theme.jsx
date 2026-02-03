import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export default function Theme() {
  const [theme, setTheme] = useState("bg-lime-800");

  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <WholeSection />
      </ThemeContext.Provider>
    </>
  );
}

const WholeSection = () => {
  return (
    <>
      <h1>Trump is Mad</h1>
      <p>
        exercitationem dicta repudiandae? Dolorem consequatur alias facere
        nihil. Consequatur, impedit id quae minus necessitatibus tenetur ad
        ratione omnis, est aliquid eaque cum tempore quis dolor libero nulla
        commodi non quidem debitis obcaecati odit quibusdam? Illum voluptatibus
        placeat quasi quia voluptates animi atque vero omnis, at praesentium
        porro distinctio excepturi harum, eligendi perspiciatis reiciendis
        aliqua
      </p>
    </>
  );
};
