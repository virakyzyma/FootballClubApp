import React, { Component } from "react";
import "./ClubInfo.css";

class ClubInfo extends Component {
  styles = [
    { backgroundColor: "#f1f1f1", color: "black", border: "2px solid gray" },
    { backgroundColor: "#0044cc", color: "white", border: "2px solid navy" },
    { backgroundColor: "#228B22", color: "white", border: "2px solid darkgreen" },
    { backgroundColor: "#ffcc00", color: "black", border: "2px solid orange" }
  ];

  getRandomStyle() {
    const index = Math.floor(Math.random() * this.styles.length);
    return this.styles[index];
  }

  render() {
    return (
      <div className="club-info" style={this.getRandomStyle()}>
        <h2>⚽ Динамо Київ</h2>
        <p><strong>Місто:</strong> Київ</p>
        <p><strong>Дата заснування:</strong> 1927</p>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/6/6e/FC_Dynamo_Kyiv_logo.svg"
          alt="Герб клубу"
          width="120"
        />
      </div>
    );
  }
}

export default ClubInfo;
