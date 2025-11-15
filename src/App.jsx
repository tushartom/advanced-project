import { useEffect, useState } from "react";
import "./app.css";
import dogeMeme from "./assets/doge-meme.jpg";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { useRef } from "react";

function App() {
  const [stage, setStage] = useState(0);
  const [showCard, setShowCard] = useState(false);
  const components = [Quote, Meme, ShowProjectBtn];
  const Current = components[stage];
  const nodeRef = useRef(null);

  useEffect(() => {
    if (stage >= components.length - 1) {
      return;
    }
    const id = setTimeout(() => {
      setStage((prev) => prev + 1);
    }, 3500);
    return () => clearTimeout(id);
  }, [stage]);

  return (
    <>
      <SwitchTransition mode="out-in">
        <CSSTransition
          nodeRef={nodeRef}
          key={stage} // required for switching
          classNames="fade" // base name for CSS classes
          timeout={1000} // match CSS transition time
          unmountOnExit // remove old component after exit
        >
          {/* show component, pass props */}
          <div ref={nodeRef}>
            <Current setShowCard={setShowCard} />
          </div>
        </CSSTransition>
      </SwitchTransition>
      {showCard && <Card />}
    </>
  );
}

function Quote() {
  return (
    <div className="quote">
      <p>
        Every complex project you build today will become your confidence
        tomorrow.
      </p>
      <span>- Tom</span>
    </div>
  );
}
function Meme() {
  return (
    <div className="meme-container">
      <img src={dogeMeme} alt="doge-meme-image" />
    </div>
  );
}
function ShowProjectBtn({ setShowCard }) {
  return (
    <>
      <button className="show-project-btn" onClick={() => setShowCard(true)}>
        Click to see the project
      </button>
    </>
  );
}
function Card() {
  const [showMessage, setShowMessage] = useState(false);
  const [day, setDay] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  function handleClick() {
    if (!day) {
      setError("Please select a day first.");
      return;
    }
    setError("");
    setShowMessage(true);
    setIsProcessing(true);
  }
  function handleChange(e) {
    setError("");
    setDay(e.target.value);
    setShowMessage(false);
    setIsProcessing(false);
  }
  return (
    <div className="card">
      <h1>Next Day Predictor</h1>
      <div className="form-container">
        <select value={day} onChange={handleChange}>
          <option value="">Select a day</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
          <option value="Saturday">Saturday</option>
          <option value="Sunday">Sunday</option>
        </select>
        <button disabled={isProcessing} onClick={handleClick}>
          {isProcessing ? "Loading" : "Predict Next Day"}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      {showMessage && <Message day={day} setIsProcessing={setIsProcessing} />}
    </div>
  );
}
function Message({ day, setIsProcessing }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= messages.length - 1) {
      setIsProcessing(false);
      return;
    }

    const id = setTimeout(() => {
      setStep((prev) => prev + 1);
    }, 2500);

    return () => clearTimeout(id);
  }, [step]);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const idx = days.indexOf(day);
  const nextDay =
    idx === -1 || idx === days.length - 1 ? days[0] : days[idx + 1];

  let finalMessage = `Your next day will be: ${nextDay}!`;
  const messages = [
    "Checking your calendar...",
    "Hacking Nasa for data...",
    "Analysing chrome search history...",
    "Dhoni Announced to play one more ipl...",
    "Predicting tomorrow...",
    finalMessage,
  ];
  return <p>{messages[step]}</p>;
}

export default App;
