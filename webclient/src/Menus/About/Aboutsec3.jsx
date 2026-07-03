import { Container, Row, Col, Button } from "react-bootstrap";
import { useState } from "react";
import demo from "../../assets/h7.jpg"; // Your image

export default function Aboutsec3() {
  const [hover, setHover] = useState(false);

  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#42d9c8" }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left Side */}
          <Col lg={6} className="text-white mb-4 mb-lg-0">
            <h1 className="display-4 fw-light mb-4">
              Haven't Found What You Like?
              <br />
              Browse Our Other Demos
            </h1>

            <p className="fs-5 lh-lg mb-4">
              Monstroid² has everything to get you covered. Take a look at the
              child themes included with the full template version. They cover
              most popular spheres of interest including Art & Photography,
              Business, Education and Design.
            </p>

            <Button
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              style={{
                backgroundColor: hover ? "#ffffff" : "transparent",
                color: hover ? "#42d9c8" : "#ffffff",
                border: "2px solid #ffffff",
                padding: "12px 35px",
                fontWeight: "600",
                transition: "0.3s",
              }}
            >
              VIEW NOW!
            </Button>
          </Col>

          {/* Right Side */}
          <Col lg={6} className="text-center">
            <img
              src={demo}
              alt="Demo"
              className="img-fluid shadow"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}