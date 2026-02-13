import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Joke from "./components/Jokes";
import JokesData from "./assets/jokesData.json";

function App() {
  const getJokes = JokesData.map((el, index) => {
    return <Joke key={el.id} setup={el.setup} punchline={el.punchline} />;
  });

  return (
    <>
      <div>{getJokes}</div>
    </>
  );
}

export default App;
