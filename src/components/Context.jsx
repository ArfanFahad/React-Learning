import React from "react";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(); // createContext is a function

export default function Context() {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <div className="bg-blue-900 p-4 text-center text-3xl font-light">
        <p>Example of createContext, useContext</p>
      </div>
      <div className="flex flex-col p-4 gap-8">
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <Header />
          <Content />
        </ThemeContext.Provider>
      </div>
    </div>
  );
}

const Header = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div>
      <header>Theme is: {theme}</header>
      <button
        className="bg-blue-900 
      pl-2 pr-2 pt-2 pb-2 rounded-sm 
      mt-4 cursor-pointer 
      hover:bg-blue-950 
      duration-300"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        Change Theme
      </button>
    </div>
  );
};

const Content = () => {
  const { theme } = useContext(ThemeContext);

  const backColor = theme === "light" ? "bg-white" : "bg-black";
  const textColor = theme === "light" ? "text-black" : "text-white";
  const borderColor =
    theme === "light" ? "border-8 border-black" : "border-8 border-white";
  const tranDuration = theme === "light" ? "duration-300" : "duration-300";

  return (
    <div>
      <section
        className={`${backColor} ${textColor} ${borderColor} ${tranDuration} p-4`}
      >
        <h1 className="font-bold text-center">I am a header</h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum
          nesciunt ex nostrum dolore? Pariatur iure autem commodi quia soluta.
          Inventore?
        </p>
      </section>
    </div>
  );
};
