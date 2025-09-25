export default function Greetings({ user }) {
  return (
    <div className="mb-5">
      <h1>Name: {user.name}</h1>
      <h1>Age: {user.age}</h1>
      <h1>Email: {user.email}</h1>
    </div>
  );
}
