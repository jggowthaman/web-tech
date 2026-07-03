import { Container, Row, Col } from "react-bootstrap";

export default function Typosec4() {
  return (
    <section className="py-5">
      <Container>

        <h2 className="fw-light mb-5">Some Other Styles</h2>

        <Row>
          <Col lg={12}>
            <div className="d-flex align-items-start">

              {/* Drop Cap */}
              <div
                className="me-4 d-flex align-items-center justify-content-center"
                style={{
                  width: "90px",
                  height: "90px",
                  backgroundColor: "#37d9c8",
                  color: "#fff",
                  fontSize: "55px",
                  fontWeight: "300",
                }}
              >
                W
              </div>

              <div>
                <p className="fs-5 text-secondary lh-lg">
                  Welcome to our wonderful world. We sincerely hope that each
                  and every user entering our website will find exactly what
                  he/she is looking for. With advanced features of activating
                  account and new login widgets, you will definitely have a
                  great experience of using our web page. It will tell you lots
                  of interesting things about our company, its products and
                  services, highly professional staff and happy customers.
                </p>

                <p className="fs-5">
                  <strong>Bold Text:</strong>{" "}
                  <strong>Whether you found me on YouTube</strong>
                </p>

                <p className="fs-5">
                  <strong>Italic:</strong>{" "}
                  <em>Whether you found me on YouTube</em>
                </p>

                <p className="fs-5">
                  <strong>Strike-through:</strong>{" "}
                  <del>Whether you found me on YouTube</del>
                </p>

                <p className="fs-5">
                  <strong>Link:</strong>{" "}
                  <a
                    href="#"
                    className="text-decoration-none"
                    style={{ color: "#37d9c8" }}
                  >
                    Whether you found me on YouTube
                  </a>
                </p>

                <p className="fs-5">
                  <strong>Inline Code:</strong>{" "}
                  <code
                    style={{
                      background: "#222",
                      color: "#fff",
                      padding: "4px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    Whether you found me on YouTube
                  </code>
                </p>
              </div>

            </div>
          </Col>
        </Row>

      </Container>
    </section>
  );
}