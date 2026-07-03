import { Container, Row, Col } from "react-bootstrap";

import {
  FaRocket,
  FaSlidersH,
  FaFileAlt,
  FaHeadset,
  FaArrowAltCircleDown,
  FaShoppingCart,
} from "react-icons/fa";

export default function AboutSec4() {
  const features = [
    {
      icon: <FaRocket />,
      title: "Built For Speed",
      text: "Built for speed and performance. Get the best results at GTmetrix and Google PageSpeed.",
    },
    {
      icon: <FaSlidersH />,
      title: "Flexible and Multipurpose",
      text: "Monstroid² allows to create various websites for complex and scalable projects.",
    },
    {
      icon: <FaFileAlt />,
      title: "SEO Friendly",
      text: "Valid code and performance optimized to make SEO easy and hassle free.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      text: "24/7 Premium technical support and great documentation are included in theme price.",
    },
    {
      icon: <FaArrowAltCircleDown />,
      title: "Social Integration",
      text: "You can easily integrate your Twitter and Facebook accounts with the website using the social widgets.",
    },
    {
      icon: <FaShoppingCart />,
      title: "Advanced UI Kit",
      text: "Monstroid² comes with a powerful and extended toolkit in addition to basic features.",
    },
  ];

  return (
    
    <section className="py-5 bg-dark">
      <Container>
        <Row className="g-5">
          {features.map((item, index) => (
            <Col xs={12} md={6} lg={4} key={index}>
              <div className="text-white">
                <div
                  className="mb-4"
                  style={{
                    color: "#3ce6d4",
                    fontSize: "3rem",
                  }}
                >
                  {item.icon}
                </div>

                <h3 className="fw-bold mb-3">{item.title}</h3>

                <p
                  className="text-light"
                  style={{
                    lineHeight: "1.8",
                    fontSize: "1.05rem",
                  }}
                >
                  {item.text}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
   
  );
}