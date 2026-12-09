import { useParams } from "react-router";
import { product as productDb } from "../../data/products";

export default function Product() {
  const { id } = useParams();
  const productsList = productDb.flatMap((group) => group.products);
  const product = productsList.find((p) => p.id === parseInt(id));
  console.log("Product:", product);

  return (
    <>
      <h1>Product: {id}</h1>
      <h1>Title {product ? product.title : "Not found"}</h1>
    </>
  );
}
