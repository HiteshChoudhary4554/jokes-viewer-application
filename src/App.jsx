import { useEffect, useState } from "react";
import Joke from "./components/Joke";

function App() {
  const [loading, setLoading] = useState(false);
  const [joke, setJoke] = useState({});
  const [next, setNext] = useState(1);
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const response = await fetch(
        "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomjokes/joke/random",
      );
      const data = await response.json();
      setJoke(data.data);
      setLoading(false);
    }
    fetchData();
  }, [next]);
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {loading ? <div>loading...</div> : <Joke setNext={setNext} joke={joke} />}
    </div>
  );
}

export default App;
