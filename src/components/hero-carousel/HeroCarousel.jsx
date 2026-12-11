import Carousel from "../carousel/Carousel";
import HeroSlide from "../hero-slide/HeroSlide";
import heroImage from "../../assets/about-us/hero-1.webp";
import aboutImage from "../../assets/about-us/about-us-1.webp";
import dress1 from "../../assets/products/dress-001.jpg";
import dress4 from "../../assets/products/dress-004.jpg";
import jacket1 from "../../assets/products/jacket-001.jpg";

const defaultSlides = [
  {
    key: "brand",
    eyebrow: "New season · Pre-loved",
    title: "Curated vintage, one piece at a time",
    subtitle:
      "Hand-picked clothing with measurements, condition grades, and character.",
    cta: "Shop all pieces",
    href: "/products",
    image: heroImage,
  },
  {
    key: "featured",
    eyebrow: "Featured · 5% off",
    title: "Blue Tiered Sundress",
    subtitle: "449 kr · Size M · Condition A",
    cta: "Shop the dress",
    href: "/products/1",
    image: dress1,
  },
  {
    key: "sale",
    eyebrow: "Sale",
    title: "Up to 15% off selected pieces",
    subtitle: "A small edit of marked-down favourites — while they last.",
    cta: "Shop the sale",
    href: "/products",
    image: dress4,
  },
  {
    key: "jackets",
    eyebrow: "The Blazer Edit",
    title: "Tailored jackets for every season",
    subtitle: "Navy, beige, cream, and brown — structured layers that last.",
    cta: "Shop jackets",
    href: "/products",
    image: jacket1,
  },
  {
    key: "values",
    eyebrow: "Why Vitmarie",
    title: "Secondhand, first choice",
    subtitle:
      "One-of-a-kind pieces, honestly graded and measured. 14-day returns.",
    cta: "How it works",
    href: "/about",
    image: aboutImage,
  },
];

export default function HeroCarousel({
  slides = defaultSlides,
  autoPlayInterval = 5000,
}) {
  return (
    <Carousel
      slides={slides.map((slide) => (
        <HeroSlide key={slide.key} {...slide} />
      ))}
      autoPlayInterval={autoPlayInterval}
    />
  );
}
