import Carousel from "react-bootstrap/Carousel";

export default function Homesec9() {
  return (
    <section className="py-5 bg-white">
      <div className="container">

        <Carousel indicators={false} interval={3000}>

          <Carousel.Item>
            <div className="text-center py-5">
              <h2 className="mb-4">Share Your Company Testimonials</h2>

              <h1 className="text-success">❝</h1>

              <p className="lead text-secondary w-75 mx-auto">
                I love to use your ready-made and beautifully looking
                templates. They are available at very affordable prices and
                save me a lot of time.
              </p>

              <h5 className="mt-4">— Jane Smith</h5>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="text-center py-5">
              <h2 className="mb-4">Share Your Company Testimonials</h2>

              <h1 className="text-success">❝</h1>

              <p className="lead text-secondary w-75 mx-auto">
                Amazing service and excellent support. The templates are easy
                to customize and helped our business grow.
              </p>

              <h5 className="mt-4">— John David</h5>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="text-center py-5">
              <h2 className="mb-4">Share Your Company Testimonials</h2>

              <h1 className="text-success">❝</h1>

              <p className="lead text-secondary w-75 mx-auto">
                Highly recommended! Beautiful UI, responsive design, and great
                customer experience.
              </p>

              <h5 className="mt-4">— Sarah Wilson</h5>
            </div>
          </Carousel.Item>

        </Carousel>

      </div>
    </section>
  );
}