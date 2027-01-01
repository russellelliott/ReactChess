import logo from './logo.svg';
import './App.css';
import Board1 from "./boards/board1";
import Board2 from "./boards/board2";
import Color from "./boards/color";
import Color2 from "./boards/color2";


import DecayChess from "./boards/DecayChess";
import FirefighterChess from "./boards/FireFighterChess";

import Home from "./Home"

//For the router/navbar stuff
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
        <nav>
          <Link to="/"> Home </Link>
          <Link to="/board1"> Board1</Link>
          <Link to="/board2"> Board2</Link>
          <Link to="/color"> Color</Link>
          <Link to="/color2"> Color2</Link>
          <Link to="/DecayChess"> Decay Chess</Link>
          <Link to="/FirefighterChess"> Firefighter Chess</Link>
                  
        </nav>
        <Routes>
              <Route path="/" element={<Home/>} />
              <Route path="/board1" element={ <Board1 /> } />
              <Route path="/board2" element={ <Board2 /> } />
              <Route path="/color" element={ <Color /> } />
              <Route path="/color2" element={ <Color2 /> } />
              <Route path="/DecayChess" element={ <DecayChess /> } />
              <Route path="/FirefighterChess" element={ <FirefighterChess /> } />

        </Routes>
      </Router>
   
  );
}

export default App;
