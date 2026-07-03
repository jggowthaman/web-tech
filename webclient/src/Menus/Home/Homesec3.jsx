// import React from 'react'
import './Home.css';
import image from '../../assets/h4.jpg'
import { Container ,Row , Col } from 'react-bootstrap';

export default function Homesec3() {
  return (
    <section>
        <div className="sec3">
        <Container>
            <Row>
                <Col md={6}>   
                     <div className="left">
                <h1>The Power of Bootstrap Toolkit</h1>
                <p>We’ve made a huge effort to provide you with the extreme power of site building via Bootstrap Toolkit. It is one of the most modern and flexible solutions for everyone who wants their website working properly and according to the latest standards.</p>
            </div> </Col>
            <Col md={6} >
        <div className="right">
                <img src={image} alt="image" />
                </div>
            </Col>
            </Row>
        </Container>
        </div>
       
    </section>
  )
}
