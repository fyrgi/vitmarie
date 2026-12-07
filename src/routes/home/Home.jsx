import Carousel from "../../components/carousel/Carousel";
import "./Home.module.css";

export default function Home() {
  const heroSlides = [
    <div
      key="1"
      style={{
        height: "400px",
        background: "#1e293b",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Summer Collection 2026</h1>
    </div>,
    <div
      key="2"
      style={{
        height: "400px",
        background: "#0f766e",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Up to 50% Off</h1>
    </div>,
    <div
      key="3"
      style={{
        height: "400px",
        background: "#4338ca",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Free Shipping Worldwide</h1>
    </div>,
  ];
  return (
    <main>
      <Carousel slides={heroSlides} autoPlayInterval={7000} />
    </main>
  );
}
