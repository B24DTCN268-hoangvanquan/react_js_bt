import React, { useState } from "react";
import Children_Component from "./children_component";

const Parent_Component: React.FC = () => {
  const [product] = useState({
    id: 1,
    name: "Bưởi da xanh",
    price: "12.000 đ",
    quantity: 6,
  });

  return (
    <div>
      <h2>Dữ liệu trong component con</h2>
      <Children_Component product={product} />
    </div>
  );
};

export default Parent_Component;
