import { Container, Row, Col } from "react-bootstrap";
import a1 from "../../assets/about1.jpg";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb"

export default function AboutSection() {
  return (
    <>
    <Breadcrumb Breadcrumbtitle='About'/>
    <section
      className="d-flex align-items-center py-5"
      style={{
        backgroundImage: `url(${a1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "70vh",
      }}
    >
      <div
        className="w-100 d-flex align-items-center py-5"
        style={{
          backgroundColor: "rgba(0,0,0,0.45)",
          minHeight: "70vh",
        }}
      >
        <Container>
          <Row className="justify-content-center text-center">
            <Col xs={12} md={10} lg={8}>
              <h1
                className="text-white fw-light display-2 display-md-1 mb-4"
              >
                About Us
              </h1>

              <p
                className="text-white fs-5 lh-lg px-2 px-md-4"
              >
                Monstroid² boasts clean and crispy design, bulletproof layout
                consistency and intuitive navigation. The template was created
                by top industry leaders in web design and user experience.
                Improve your audience engagement and loyalty with simple and
                user-friendly tools offered by our template.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
    </>
  );
}