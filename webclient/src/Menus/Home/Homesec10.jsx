import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";

export default function Homesec10() {
  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h2 className="fw-light mb-3">
              Get Latest News Delivered Daily
            </h2>

            <p className="fs-5 fw-light mb-5 text-muted">
              We will send you breaking news right to your inbox.
            </p>

            <InputGroup size="lg">
              <InputGroup.Text className="bg-white border-end-0">
                <i className="bi bi-envelope-fill"></i>
              </InputGroup.Text>

              <Form.Control
                type="email"
                placeholder="Enter Your Email"
                className="border-start-0"
              />

              <Button
                variant="success"
                style={{
                  backgroundColor: "#28d19c",
                  border: "none",
                }}
              >
                Subscribe!
              </Button>
            </InputGroup>
          </Col>
        </Row>
      </Container>
    </section>
  );
}