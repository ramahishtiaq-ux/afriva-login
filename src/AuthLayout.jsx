import { useState, useEffect } from "react";
import "./Login.css";
import logo from "./assets/logo.png";
import slide1 from "./assets/slide1.jpg";
import slide2 from "./assets/slide2.png";
import slide3 from "./assets/slide3.jpg";
import slide4 from "./assets/slide4.jpg";

const slides = [slide1, slide2, slide3, slide4];

export default function AuthLayout({ title, subtitle, children, footer }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page">
      <p className="page-title">{title}</p>

      <div className="card">
        <div className="form-side">
          <img src={logo} alt="Afriva" className="logo" />
          <h1 className="title">{title}</h1>
          <p className="subtitle">{subtitle}</p>
          <hr className="divider" />

          {children}

          <p className="signup">{footer}</p>
        </div>

        <div className="image-side">
          <img src={slides[active]} alt="Clothes rack" />
          <div className="dots">
            {slides.map((_, i) => (
              <span
                key={i}
                className={i === active ? "dot active" : "dot"}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
