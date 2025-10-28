import { Container, Row, Col } from "react-bootstrap";

const Columnas = () => (
  <Container>
    <h2 style={{ margin: "1rem 0" }}>Ejemplo de Grid en React Bootstrap</h2>
    <Row>
      <Col style={{ backgroundColor: "#d9edf7", border: "1px solid #bce8f1", padding: "1rem" }}>Columna 1</Col>
      <Col style={{ backgroundColor: "#dff0d8", border: "1px solid #d6e9c6", padding: "1rem" }}>Columna 2</Col>
      <Col style={{ backgroundColor: "#fcf8e3", border: "1px solid #faebcc", padding: "1rem" }}>Columna 3</Col>
      <Col style={{ backgroundColor: "#f2dede", border: "1px solid #ebccd1", padding: "1rem" }}>Columna 4</Col>
      <Col style={{ backgroundColor: "#eeeeee", border: "1px solid #ccc", padding: "1rem" }}>Columna 5</Col>
    </Row>
  </Container>
);

export default Columnas;
