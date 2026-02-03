export default function Greetings() {
  console.log("App rendered");

  const doubled = 10 * 2;

  return <div className="mb-5">{doubled}</div>;
}
