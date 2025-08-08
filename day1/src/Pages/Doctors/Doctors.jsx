import "./Doctors.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import img1 from "../Doctors/1.jpg";
import img2 from "../Doctors/2.jpg";
import img3 from "../Doctors/3.jpg";
import img4 from "../Doctors/4.jpg";
import img5 from "../Doctors/5.jpg";

import { NavLink } from "react-router-dom";
const topDoctors = [
  {
    name: "Dr. Ashok Seth",
    specialty: "Interventional Cardiologist",
    qualifications: "MBBS, MRCP, FRCP, FACC",
    experience: "29 years",
    img: img1,
  },
  {
    name: "Dr. Devi Prasad Shetty",
    specialty: "Cardiac Surgeon",
    qualifications: "MBBS, MS, FRCS",
    experience: "15 years",
    img: img2,
  },
  {
    name: "Dr. Ramakanta Panda",
    specialty: "CT Surgeon",
    qualifications: "MBBS, MCh",
    experience: "25 years",
    img: img3,
  },
  {
    name: "Dr. T. S. Kler",
    specialty: "Cardiologist & Electrophysiologist",
    qualifications: "MBBS, MD, DM",
    experience: "30 years",
    img: img4,
  },
  {
    name: "Dr. Tejas Patel",
    specialty: "Interventional Cardiologist",
    qualifications: "MBBS, MD, DM",
    experience: "30 years",
    img: img5,
  },
];

function App() {
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
  };

  return (
    <div className="slider-containerr">
      <h1>Top Doctors</h1>
      <div className="slider-inner">
        <Slider {...settings}>
          {topDoctors.map((item, index) => (
            <div key={index} className="card-wrappers">
              <div className="cardss">
                <div className="card-imagess">
                  <img src={item.img} />
                </div>
                <div className="card-content">
                  <p>{item.name}</p>
                </div>
                <div className="card-descr">
                  <p>{item.specialty}</p>
                  <p>{item.qualifications}</p>
                  <p>Experience:{item.experience}</p>
                </div>
                <div className="card-btnn">
                  <NavLink
                    to={`/appointment/${encodeURIComponent(item.name)}`}
                    state={{
                      name: item.name,
                      specialty: item.specialty,
                      qualifications: item.qualifications,
                      img: item.img,
                      experience:item.experience,
                    }}
                  >
                    <button>Book Appointment</button>
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default App;
