  import Header from "./Components/Header/Header";
  import Home from "./Menus/Home/Home";
  import Footer from "./Components/Footer/Footer";
  import Contact from "./Menus/Contact/Contact";
  import About from "./Menus/About/About";
  import Typgraphy from "./Menus/Typography/Typgraphy";
  import { Routes,Route } from "react-router-dom";

  export default function App() {
    return (
    <>
      <Header/>
        <Routes >
          <Route  path="/" element={<Home/>} />
          <Route path="/about" element={  <About/>} />
          <Route path="/typography" element={  <Typgraphy/>} />
          <Route path="/Contact" element={  <Contact/>} />
        </Routes>
        <Footer/>
      </>
    )
  }
