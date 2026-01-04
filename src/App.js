import "./styles/main.css";
import Navbar from "./components/navbar/Navbar";

import Footer from "./components/footer/Footer";
import Home from "./pages/Home";
import ProjectPage from "./pages/Projects";
import Contacts from "./pages/Contacts";
import SingleProjectPage from "./pages/singleProjectPage";
import { BrowserRouter as Router, Routes as Routes, Route as Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
         <Router>
            <Navbar />
        
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/projects" element={<ProjectPage /> }></Route>
              <Route path="/single-project" element={<SingleProjectPage />}></Route>
              <Route path="/contacts" element={ <Contacts />}></Route>
            </Routes>
            
            <Footer /> 
        </Router>
       
        

    </div>
  );
}

export default App;
