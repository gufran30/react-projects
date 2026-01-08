import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [advice, setAdvice] = useState("");

  const fetchAdvice = async () => {
    try {
      const response = await axios.get("https://api.adviceslip.com/advice");
      const result = response.data.slip.advice;
      console.log(result);
      setAdvice(result);
    } catch (error) {
      console.log("Error While fetching advice", error);
    }
  };

  useEffect(() => {
    return () => fetchAdvice();
  }, []);

  return (
    <div className="app-container">
      <div className="card">
        <h1>{advice}</h1>
        <button onClick={() => fetchAdvice()} className="advice-btn">
          <span>GIVE ME ADVICE!</span>
        </button>
      </div>
    </div>
  );
};

export default App;
