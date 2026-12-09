import { useParams } from "react-router";

export default function Product() {
  const { slug } = useParams();

  return <h1>Product: {slug}</h1>;
}
