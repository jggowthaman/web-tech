import { Container } from "react-bootstrap";

export default function Typosec3() {
  return (
    <section className="py-5 bg-white">
      <Container>
        <h2 className="fw-light mb-5">Blockquotes</h2>

        <div className="text-center py-5">
          <div
            className="mb-3"
            style={{
              fontSize: "4rem",
              color: "#38d9c8",
              lineHeight: "1",
            }}
          >
            ❝
          </div>

          <h1
            className="fw-light mx-auto"
            style={{
              maxWidth: "850px",
              lineHeight: "1.4",
            }}
          >
            Gowthaman Tech is perfect to display the members of your
            staff, team or working force.
          </h1>

          <p
            className="text-secondary mt-4"
            style={{
              fontSize: "1.5rem",
              fontStyle: "italic",
            }}
          >
            — Gowthaman
          </p>
        </div>
      </Container>
    </section>
  );
}