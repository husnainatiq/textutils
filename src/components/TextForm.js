import React, { useState } from "react";
import PropTypes from "prop-types";

export default function TextForm(props) {
  const [text, setText] = useState("Enter text here");
    const [copyText, setCopyText] = useState("Copy to clipboard");
  // Handle user input
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // Convert text to uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };
  // Convert text to lowercase
  const handlelowClick = () => {
    setText(text.toLowerCase());
  };
  // Copy text to clipboard
 const handlecopytoclipboard = () => {
  navigator.clipboard.writeText(text);
  setCopyText("Copied!");
};

  return (
    <>
      <div>
        <h1 className="my-3">{props.headings}</h1>

        <div className="form-field">
          <textarea
            className="form-control"
            id="mybox"
            rows="9"
            value={text}
            onChange={handleOnChange}
            placeholder="Enter your message here..."
          ></textarea>
        </div>

        <button className="btn btn-primary my-3" onClick={handleUpClick}>
          Convert to uppercase
        </button>
        <button className="btn btn-primary my-3 mx-8" onClick={handlelowClick}>
          Convert to lowercase
        </button>
        <button
          className="btn btn-primary my-3 mx-2"
          onClick={handlecopytoclipboard}
        >
          {copyText}
        </button>
      </div>
      <div className="container my-3">
        <h2>Your text summary</h2>
        <p>
          {text.split(" ").filter((element) => element.length !== 0).length}{" "}
          words and {text.length} characters
        </p>
        <p>
          {0.008 *
            text.split(" ").filter((element) => element.length !== 0)
              .length}{" "}
          Minutes read
        </p>
        <h2>Preview</h2>
        <p>
          {text.length > 0
            ? text
            : "Enter something in the textbox above to preview it here"}
        </p>
      </div>
    </>
  );
}

TextForm.propTypes = {
  headings: PropTypes.string.isRequired,
};

TextForm.defaultProps = {
  headings: "Enter your text to analyze",
};
