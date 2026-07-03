import { Container, Row, Col } from "react-bootstrap";

export default function Aboutsec2() {
  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="g-5">
          <Col xs={12} lg={6} className="text-center text-lg-start">
            <h2
              className="fw-light text-dark mb-4 display-4"
            >
              Our Mission
            </h2>

            <p
              className="text-secondary fs-5 lh-lg"
            >
              Cum orexis cantare, omnes elevatuses quaestio alter, bassus
              eleateses. Nunquam talem animalis. Est domesticus victrix,
              cesaris. Nunquam carpseris idoleum. Pess prarere in piscinam.
              Credere tandem ducunt ad flavum candidatus. Impositios credere
              in piscinam.
            </p>
          </Col>

          <Col xs={12} lg={6} className="text-center text-lg-start">
            <h2
              className="fw-light text-dark mb-4 display-4"
            >
              Our Vision
            </h2>

            <p
              className="text-secondary fs-5 lh-lg"
            >
              Secundus, teres stellas sapienter captis de alter, bi-color
              foris imperiums torus est. Varius nutrixs ducunt ad plasmator
              mirabilis, silva! Secundus, emeritis menss aegre promissio
              devirginato.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}