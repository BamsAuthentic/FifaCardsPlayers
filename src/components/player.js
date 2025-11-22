// src/components/Player.js
import React from "react";
import { Card } from "react-bootstrap";

// Components players
const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <Card style={{ width: "18rem", margin: "15px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <Card.Img variant="top" src={imageUrl} alt={name} style={{ height: "250px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {jerseyNumber} <br />
          <strong>Âge :</strong> {age} ans
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Default Values
Player.defaultProps = {
  name: "Inconnu",
  team: "Équipe non définie",
  nationality: "Non spécifiée",
  jerseyNumber: 0,
  age: "N/A",
  imageUrl: "https://via.placeholder.com/250x250.png?text=Joueur"
};

export default Player;

