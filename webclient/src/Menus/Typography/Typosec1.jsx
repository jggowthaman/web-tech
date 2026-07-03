import { Container, Row, Col } from "react-bootstrap";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb"

export default function Typosec1() {
  return (
    <section className="py-5 bg-white">
        <Breadcrumb Breadcrumbtitle='Typography'/>
      <Container>
        <Row>
          {/* Main Content */}
          <Col lg={9}>
            {/* H1 */}
            <div className="mb-5">
              <h1 className="display-1 fw-normal mb-4">H1 Heading</h1>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>

            <hr className="my-5" />

            {/* H2 */}
            <div className="mb-5">
              <h2
                className="fw-light mb-4"
                style={{ fontSize: "3.5rem" }}
              >
                H2 Heading
              </h2>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>

            <hr className="my-5" />

            {/* H3 */}
            <div className="mb-5">
              <h3
                className="fw-light mb-4"
                style={{ fontSize: "3rem" }}
              >
                H3 Heading
              </h3>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>

            <hr className="my-5" />

            {/* H4 */}
            <div className="mb-5">
              <h4
                className="fw-light mb-4"
                style={{ fontSize: "2.4rem" }}
              >
                H4 Heading
              </h4>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>

            <hr className="my-5" />

            {/* H5 */}
            <div className="mb-5">
              <h5
                className="fw-light mb-4"
                style={{ fontSize: "2rem" }}
              >
                H5 Heading
              </h5>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>

            <hr className="my-5" />

            {/* H6 */}
            <div className="mb-5">
              <h6
                className="fw-light mb-4"
                style={{ fontSize: "1.6rem" }}
              >
                H6 Heading
              </h6>

              <p className="text-secondary fs-5 lh-lg">
                Welcome to our wonderful world. We sincerely hope that each and
                every user entering our website will find exactly what he/she is
                looking for. With advanced features of activating account and
                new login widgets, you will definitely have a great experience
                of using our web page.
              </p>
            </div>
          </Col>

          {/* Sidebar */}
          <Col lg={3} className="mt-5 mt-lg-0">
            <div className="mb-5">
              <h4 className="fw-light mb-4">Categories</h4>

              <ul className="list-unstyled">
                <li className="mb-3 text-secondary">Petitta Homepage</li>
                <li className="mb-3 text-secondary">New Page Examples</li>
                <li className="mb-3 text-secondary">Parallax Sections</li>
                <li className="mb-3 text-secondary">Shortcode Central</li>
                <li className="mb-3 text-secondary">Ultimate Font Collection</li>
              </ul>
            </div>

            <hr />

            <div className="mt-5">
              <h4 className="fw-light mb-4">Latest Posts</h4>

              <div className="mb-4">
                <small className="text-success">Jan 20, 2019</small>
                <p className="mb-0">How to Use Bootstrap Framework</p>
              </div>

              <div className="mb-4">
                <small className="text-success">Jan 20, 2019</small>
                <p className="mb-0">
                  5 Things to Know Before You Begin
                </p>
              </div>

              <div>
                <small className="text-success">Jan 20, 2019</small>
                <p className="mb-0">
                  Installing Your First HTML Template
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}