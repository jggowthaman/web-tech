import { FaMagic, FaTabletAlt, FaUsers } from "react-icons/fa";

export default function Homesec5() {
  return (
    <div className="container py-5">
      <div className="row g-5">

        <div className="col-lg-4 col-md-6">
          <div className="d-flex align-items-start">
            <FaMagic className="text-success fs-2 me-3 w-25" />
            <div>
              <h3 className="h4">Pixel Perfect Typography</h3>
              <p className="text-muted mt-3">
                It’s impossible to ignore the fact that perfect typography is a
                key asset of design success. We concentrated on classic
                proportions, great readability and better user experience to
                produce a modern and user-friendly template.
              </p>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div className="d-flex align-items-start">
            <FaTabletAlt className="text-success fs-2 me-3 w-25" />
            <div>
              <h3 className="h4">Great for Any Device</h3>
              <p className="text-muted mt-3">
                This template is fully responsive and Retina-ready. It works
                perfectly on desktops, laptops, tablets, and smartphones.
              </p>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div className="d-flex align-items-start">
            <FaUsers className="text-success fs-2 me-3 w-25" />
            <div>
              <h3 className="h4">Made for People</h3>
              <p className="text-muted mt-3">
                Monstroid² is built for real users who enjoy easy website
                development while looking for a clean and modern design.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}