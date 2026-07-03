// import React from 'react'
import './Home.css';
import { Container,Row,Col } from 'react-bootstrap';

export default function Herosec2() {
  return (
    <section>
        <Container>
            <Row>
                <Col md={3}></Col>
                <Col md={6}>
                    <div className="sec2">
                    <div className="title">
                    <h1>Consistency is the key</h1>
                    </div>
                    <div className="para">
                    <p>Gowthaman Tech boasts clean and crispy design, bulletproof layout consistency and intuitive  navigation. The template was created by top industry leaders in web design and user experience. Improve your audience engagement and loyalty with simple and user friendly tools offered by our template.</p>
                    </div>
                    </div>   
                </Col>
                <Col md={3}></Col>
            </Row>
        </Container>
    </section>
  )
}
