import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/about";
function App() {
  return (
    <>
      <Navbar title="TextUtills" abouttext="About TextUtills"/>
      {/* <div className="container">
          <TextForm headings="Enter your text to analyze" />
      </div> */}
      <About />

    </>
  );
}

export default App;
