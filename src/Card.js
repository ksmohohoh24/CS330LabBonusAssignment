import { useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import ModalComponent from "./ModalComponent";

export default function Cards() {
  const [show, setShow] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  const handleClose = () => setShow(false);

  const handleShow = (card) => {
    setSelectedCard(card);
    setShow(true);
  };

  const data = [
    { id: 1, title: "Card 1", text: "This is card 1" },
    { id: 2, title: "Card 2", text: "This is card 2" },
    { id: 3, title: "Card 3", text: "This is card 3" },
  ];

  return (
    <>
      <Row>
        {data.map((card) => (
          <Col md={4} key={card.id}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text>{card.text}</Card.Text>

                <Button
                  variant="primary"
                  onClick={() => handleShow(card)}
                >
                  Open Modal
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <ModalComponent
        show={show}
        handleClose={handleClose}
        title={selectedCard?.title}
        content={selectedCard?.text}
      />
    </>
  );
}
