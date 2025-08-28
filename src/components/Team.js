import React, { Component } from "react";

class Team extends Component {
  render() {
    const players = [
      { name: "Андрій Ярмоленко", position: "Нападник" },
      { name: "Віталій Буяльський", position: "Півзахисник" },
      { name: "Ілля Забарний", position: "Захисник" },
      { name: "Георгій Бущан", position: "Воротар" }
    ];

    return (
      <div className="team">
        <h2>👥 Склад команди</h2>
        <ul>
          {players.map((player, index) => (
            <li key={index}>
              {player.name} — {player.position}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Team;

