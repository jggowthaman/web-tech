import Carousel from "react-bootstrap/Carousel";
import { Row, Col } from "react-bootstrap";

import s1 from "../../assets/H video.mp4";
import s2 from "../../assets/h0.jpg";
import s3 from "../../assets/h1.jpg";

import Buttons from "../../Components/Buttons/Buttons";
import "./Home.css";

export default function Herosec1() {
  return (
    <div className="herosec">
      <Carousel data-bs-theme="dark" fade>

        {/* Slide 1 */}
        <Carousel.Item>
          <video
            className="d-block w-100 background-video"
            src={s1}
            autoPlay
            muted
            loop
            playsInline
          />

          <Carousel.Caption>
            <h1>Built by Geeks & Used by Humans</h1>
            <p>
              Gowthaman Tech aims to satisfy real needs of real projects.
              We've got a pack of tools for that.
            </p>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={s2}
            alt="Second Slide"
          />

          <Carousel.Caption>
            <h2>Gowthaman Tech</h2>
            <p>New HTML Templates Generation</p>

            <Row className="justify-content-center mt-3 g-3">
              <Col xs="auto">
                <Buttons Btntitle="SEE FEATURES" />
              </Col>

              <Col xs="auto">
                <Buttons Btntitle="SUBSCRIBE" />
              </Col>
            </Row>
          </Carousel.Caption>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={s3}
            alt="Third Slide"
          />

          <Carousel.Caption>
            <h1>
              The Power of Bootstrap
              <br />
              Discover it with Gowthaman Tech
            </h1>

            <div className="mt-3">
              <Buttons Btntitle="Subscribe" />
            </div>
          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>
    </div>
  );
}