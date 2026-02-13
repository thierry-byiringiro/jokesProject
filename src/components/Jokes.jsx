import { useState } from "react";

export default function Joke(props) {
  const [isShown, getShown] = useState(false);
  function handleClick() {
    getShown(!isShown);
  }
  return (
    <>
      <div>
        {props.setup && <h3>{props.setup}</h3>}
        {isShown && <p>{props.punchline}</p>}
        <hr />
      </div>
      <button onClick={handleClick}>
        {isShown ? "Show " : "Hide "}punchline
      </button>
    </>
  );
}
