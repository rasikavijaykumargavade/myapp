import React from "react";

function QuoteBox({ quote, author, onNewQuote, onCopy }) {
  return (
    <div className="quote-container">
      <h1>Random Quote Generator</h1>
      <div className="quote-box">
        <p className="quote">"{quote}"</p>
        <p className="author">— {author}</p>
      </div>
      <div className="buttons">
        <button onClick={onNewQuote}>New Quote</button>
        <button onClick={onCopy}>Copy Quote</button>
      </div>
    </div>
  );
}

export default QuoteBox;
