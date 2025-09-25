import React from "react";

const MyContext = React.createContext();

export default function PropDrilling() {
  const user = {
    name: "Fahad",
    age: 25,
  };

  return (
    <div>
      <p>This Data is from Prop Drilling</p>
      <Parent user={user} />
      <br />
      <br />
      <MyContext.Provider value={user}>
        <Something />
        <br />
        <br />
        <PersonalData />
      </MyContext.Provider>
    </div>
  );
}

const Something = () => {
  const data = React.useContext(MyContext);
  return (
    <div>
      <p>This is from Context</p>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
    </div>
  );
};

const PersonalData = () => {
  const data = React.useContext(MyContext);
  return (
    <div>
      <p>Third Time Using Context</p>
      <p>{data.name}</p>
      <p>{data.age}</p>
    </div>
  );
};

const Parent = ({ user }) => {
  return <Child user={user} />;
};

const Child = ({ user }) => {
  return <GrandChild user={user} />;
};

const GrandChild = ({ user }) => {
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
};
