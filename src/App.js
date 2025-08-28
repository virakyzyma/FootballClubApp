import React, { Component } from "react";
import ClubInfo from "./components/ClubInfo";
import Achievements from "./components/Achievements";
import Team from "./components/Team";

class App extends Component {
  render() {
    return (
      <div className="App">
        <h1>Футбольний клуб</h1>
        <ClubInfo />
        <Achievements />
        <Team />
      </div>
    );
  }
}

export default App;
