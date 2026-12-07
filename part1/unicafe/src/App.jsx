import { useState } from "react";

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const [all, setAll] = useState(0);
  const [average, setAverage] = useState(0);
  const [positiveFeedback, setPositiveFeedback] = useState(0);

  const increaseGood = () => {
    const updatedGood = good + 1;
    const updatedAll = all + 1;
    setGood(updatedGood);
    setAll(updatedAll);
    setAverage((updatedGood * 1 + bad * -1) / updatedAll);
    setPositiveFeedback((updatedGood / updatedAll) * 100);
  };

  const increaseNeutral = () => {
    const updatedNeutral = neutral + 1;
    const updatedAll = all + 1;
    setNeutral(updatedNeutral);
    setAll(updatedAll);
    setAverage((good * 1 + bad * -1) / updatedAll);
    setPositiveFeedback((good / updatedAll) * 100);
  };

  const increaseBad = () => {
    const updatedBad = bad + 1;
    const updatedAll = all + 1;
    setBad(updatedBad);
    setAll(updatedAll);
    setAverage((good * 1 + updatedBad * -1) / updatedAll);
    setPositiveFeedback((good / updatedAll) * 100);
  };

  return (
    <>
      <Header title={"give feedback"} />
      <Button text={"good"} onClick={increaseGood} />
      <Button text={"neutral"} onClick={increaseNeutral} />
      <Button text={"bad"} onClick={increaseBad} />
      <Header title={"statistics"} />
      <div>good {good}</div>
      <div>neutral {neutral}</div>
      <div>bad {bad}</div>
      <div>all {all}</div>
      <div>average {average}</div>
      <div>positive {positiveFeedback} %</div>
    </>
  );
};

const Header = ({ title }) => <h1>{title}</h1>;

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

export default App;
