// src/components/PlayersList.js
import React from "react";
import Player from "./player";
import players from "../Data/players";
import { Container, Row, Col } from "react-bootstrap";

const PlayersList = () => {
  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4"> FIFA CARDS PLAYERS</h2>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3}>
            {/* Use the spread operator to pass all props */}
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
