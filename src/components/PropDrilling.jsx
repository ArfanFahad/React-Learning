import React from "react";

const MyContext = React.createContext();

export default function PropDrilling() {
  const user = {
    name: "Fahad",
    age: 25,
    dob: "1997-23-22",
  };

  const anotherUser = {
    name: "Habib",
    age: 40,
  };

  return (
    <div>
      <div className="border-2 py-2 px-4 inline-block">
        <p>This Data is from Prop Drilling</p>
        {/* <Parent user={user} /> */}
        <AnotherUser data={anotherUser} />
      </div>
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
      <p>Dob: {data.dob}</p>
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

const AnotherUser = ({ data }) => {
  const { name, age } = data;
  return (
    <>
      <ul>
        <li>Name: {name}</li>
        <li>Age: {age}</li>
      </ul>
      <AnotherParent yourData={data} />
    </>
  );
};

const AnotherParent = ({ yourData }) => {
  const { name, age } = yourData;
  return (
    <>
      <br></br>
      <h1>This is another parent, for props drilling</h1>
      <ul>
        <li>Name: {name}</li>
        <li>Age: {age}</li>
      </ul>
    </>
  );
};

const Parent = ({ user }) => {
  return (
    <>
      <Child user={user} />
    </>
  );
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
