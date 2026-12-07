import { useParams } from "react-router";
import "./Product.module.css";

export default function Product() {
  const { slug } = useParams();

  return <h1>Product: {slug}</h1>;
}
