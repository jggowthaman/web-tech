import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaVimeoV,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-light pt-5">
      <Container>
        <Row>

          {/* About */}
          <Col lg={3} md={6} className="mb-4">
            <h4 className="mb-4">About</h4>
            <p className="text-muted">
              Gowthaman Tech is an HTML template that fits both developers and
              beginners. It comes with many tools and features to create
              beautiful websites quickly.
            </p>
          </Col>

          {/* Quick Links */}
          <Col lg={3} md={6} className="mb-4">
            <h4 className="mb-4">Quick Links</h4>

            <ul className="list-unstyled">
              <li><a href="#" className="text-success text-decoration-none">Retina Homepage</a></li>
              <li><a href="#" className="text-success text-decoration-none">New Page Examples</a></li>
              <li><a href="#" className="text-success text-decoration-none">Parallax Sections</a></li>
              <li><a href="#" className="text-success text-decoration-none">Shortcode Central</a></li>
              <li><a href="#" className="text-success text-decoration-none">Ultimate Font Collection</a></li>
            </ul>
          </Col>

          {/* Recent Comments */}
          <Col lg={3} md={6} className="mb-4">
            <h4 className="mb-4">Recent Comments</h4>

            <p><strong>Brian Williamson</strong><br />Site Speed and Search Engine Optimization</p>

            <p><strong>Brian Williamson</strong><br />5 Things to Know Before You Buy an HTML Template</p>

            <p><strong>Brian Williamson</strong><br />Turning Your Site into a Sales Machine</p>
          </Col>

          {/* Contact */}
          <Col lg={3} md={6} className="mb-4">
            <h4 className="mb-4">Contacts</h4>

            <p><strong>Address:</strong><br />4578 Marmora Road, Glasgow</p>

            <p><strong>Phone:</strong><br />(800) 123-0045</p>

            <p><strong>Email:</strong><br />info@demo.com</p>

            <p><strong>Open:</strong><br />Mon–Fri: 10 AM – 8 PM</p>
          </Col>

        </Row>

        <hr />

        <Row className="align-items-center py-3">
          <Col md={6}>
            <p className="mb-0 text-muted">
              © 2026 Gowthaman Tech. Design by Webniqo
            </p>
          </Col>

          <Col md={6} className="text-md-end mt-3 mt-md-0">
            <FaFacebookF className="me-3 text-success" />
            <FaTwitter className="me-3 text-success" />
            <FaGooglePlusG className="me-3 text-success" />
            <FaVimeoV className="me-3 text-success" />
            <FaYoutube className="me-3 text-success" />
            <FaPinterestP className="text-success" />
          </Col>
        </Row>
      </Container>
    </footer>
  );
}