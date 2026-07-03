import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaVimeoV,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";

import team1 from "../../assets/h8.jpg";
import team2 from "../../assets/h9.jpg";
import team3 from "../../assets/h10.jpg";

export default function Homesec8() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4">Represent Your Staff</h1>
        <p className="text-muted mt-3">
          You can easily display the members of your staff, team or workforce.
          Within Gowthaman Tech template you can present your team members using
          the perfectly looking and easy-to-use interface with special design
          and multiple styling options.
        </p>
      </div>

      <div className="row g-4">

        <div className="col-lg-4 col-md-6">
          <div className="card border-0 text-center shadow-sm">
            <img src={team1} alt="Brian King" className="card-img-top" />

            <div className="card-body">
              <h3>Brian King</h3>
              <p className="text-muted">Director</p>

              <div className="d-flex justify-content-center gap-3 text-success fs-5">
                <FaFacebookF />
                <FaTwitter />
                <FaGooglePlusG />
                <FaVimeoV />
                <FaYoutube />
                <FaPinterestP />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div className="card border-0 text-center shadow-sm">
            <img src={team2} alt="Amanda Smith" className="card-img-top" />

            <div className="card-body">
              <h3>Amanda Smith</h3>
              <p className="text-muted">Marketing Manager</p>

              <div className="d-flex justify-content-center gap-3 text-success fs-5">
                <FaFacebookF />
                <FaTwitter />
                <FaGooglePlusG />
                <FaVimeoV />
                <FaYoutube />
                <FaPinterestP />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div className="card border-0 text-center shadow-sm">
            <img src={team3} alt="George Nelson" className="card-img-top" />

            <div className="card-body">
              <h3>George Nelson</h3>
              <p className="text-muted">Designer</p>

              <div className="d-flex justify-content-center gap-3 text-success fs-5">
                <FaFacebookF />
                <FaTwitter />
                <FaGooglePlusG />
                <FaVimeoV />
                <FaYoutube />
                <FaPinterestP />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}