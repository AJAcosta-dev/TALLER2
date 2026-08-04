import React, { useState } from "react";
import { FlatList } from "react-native";

import ProductCard from "./ProductCard";
import { products, Product } from "../data/products";

interface ProductWithLikes extends Product {
  likes: number;
}

export default function ProductList() {

  const [productList, setProductList] = useState<ProductWithLikes[]>(

    products.map(product => ({
      ...product,
      likes: 0,
    }))

  );

  function addLike(id: string) {

    const newProducts = productList.map(product => {

      if (product.id === id) {

        return {
          ...product,
          likes: product.likes + 1,
        };

      }

      return product;

    });

    setProductList(newProducts);

  }

  return (

    <FlatList

      data={productList}

      keyExtractor={(item) => item.id}

      renderItem={({ item }) => (

        <ProductCard

          name={item.name}
          price={item.price}
          image={item.image}
          likes={item.likes}
          onLike={() => addLike(item.id)}

        />

      )}

    />

  );

}