import { useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", desc: "High performance laptop" },
  { id: 2, name: "Phone", desc: "Smartphone device" },
  { id: 3, name: "Tablet", desc: "Portable tablet" },
  { id: 4, name: "Watch", desc: "Smartwatch" },
  { id: 5, name: "Camera", desc: "Digital camera" }
];

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id == id);

  if (!product) return <h2>Product not found</h2>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.desc}</p>
    </div>
  );
}

export default ProductDetails;