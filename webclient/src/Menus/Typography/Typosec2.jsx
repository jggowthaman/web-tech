import { Container, Row, Col } from "react-bootstrap";

export default function Typosec2() {
  return (
    <section className="py-5">
      <Container>
        {/* Unordered List */}
        <Row className="mb-5">
          <Col lg={12}>
            <h2 className="fw-light mb-4">Unordered List</h2>

            <ul
              className="ps-4"
              style={{ lineHeight: "2.5", fontSize: "1.2rem" }}
            >
              <li>10 Reasons to Buy Monstroid².</li>
              <li>Getting to another level of design.</li>
              <li>Clean Style. Cons and Pros.</li>
            </ul>
          </Col>
        </Row>

        <hr className="my-5" />

        {/* Ordered List */}
        <Row>
          <Col lg={12}>
            <h2 className="fw-light mb-4">Ordered List</h2>

            <ol
              className="ps-4"
              style={{ lineHeight: "2.5", fontSize: "1.2rem" }}
            >
              <li>10 Reasons to Buy Monstroid².</li>
              <li>Getting to another level of design.</li>
              <li>Clean Style. Cons and Pros.</li>
            </ol>
          </Col>
        </Row>
      </Container>
    </section>
  );
}