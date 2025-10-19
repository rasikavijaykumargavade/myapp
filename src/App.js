import React, { useState, useEffect } from "react";
import QuoteBox from "./Components/QuoteBox";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [bgColor, setBgColor] = useState("#89f7fe");

  const fetchQuote = async () => {
    try {
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/quotes/quote/random"
      );
      const data = await res.json();
      setQuote(data.data.content);
      setAuthor(data.data.author);
      changeBackground();
    } catch (err) {
      setQuote("Failed to fetch quote. Try again!");
      setAuthor("");
    }
  };

  const changeBackground = () => {
    const colors = [
      "#89f7fe",
      "#66a6ff",
      "#f6d365",
      "#fda085",
      "#a1c4fd",
      "#c2e9fb",
    ];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(random);
  };

  useEffect(() => {
    async function getQuote() {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/quotes/quote/random"
        );
        const data = await res.json();
        setQuote(data.data.content);
        setAuthor(data.data.author);
        changeBackground();
      } catch (err) {
        setQuote("Failed to fetch quote. Try again!");
        setAuthor("");
      }
    }
    getQuote();
  }, []);

  const copyQuote = () => {
    navigator.clipboard.writeText(`"${quote}" — ${author}`);
    alert("Quote copied to clipboard!");
  };

  return (
    <div
      className="app"
      style={{
        background: `linear-gradient(135deg, ${bgColor}, white)`,
        transition: "background 0.8s ease",
      }}
    >
      <QuoteBox
        quote={quote}
        author={author}
        onNewQuote={fetchQuote}
        onCopy={copyQuote}
      />
    </div>
  );
}

export default App;
