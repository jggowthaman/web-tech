import { Container, Row, Col, Image } from "react-bootstrap";
import centerImg from "../../assets/h4.jpg";

export default function Typosec5() {
  return (
    <section className="py-5">
      <Container>

        <h2 className="fw-light mb-4">
          Centre aligned image
        </h2>

        <p
          className="text-secondary fs-5 lh-lg mb-5"
          style={{ maxWidth: "900px" }}
        >
          Welcome to our wonderful world. We sincerely hope that each and every
          user entering our website will find exactly what he/she is looking
          for. With advanced features of activating account and new login
          widgets, you will definitely have a great experience of using our web
          page.
        </p>

        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <Image
              src={centerImg}
              fluid
              rounded
            />
          </Col>
        </Row>

      </Container>
    </section>
  );
}