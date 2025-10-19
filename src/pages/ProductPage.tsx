import { useEffect, useState, type FC } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";
import styled from "styled-components";
import type { Product } from "../types/product";

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const BackLink = styled(Link)`
  color: #667eea;
  text-decoration: none;
  margin-bottom: 20px;
  display: inline-block;
`;

const ProductText = styled.p`
  color: #666;
  margin-bottom: 15px;
  text-align: left;
`;

const ImagesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ProductPage: FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (selectedProduct) return;
    products.forEach((product) => {
      if (product?.name === window.location.pathname.split("/").pop()) {
        setSelectedProduct(product);
      }
    });
  }, [products]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%23999'%3EImage not available%3C/text%3E%3C/svg%3E";
  };

  return (
    <Container>
      <BackLink to="/">BACK</BackLink>

      <ProductText>{selectedProduct?.name}</ProductText>
      <ProductText>{selectedProduct?.number}</ProductText>
      <ProductText>{selectedProduct?.description}</ProductText>

      {selectedProduct?.images && selectedProduct?.images.length > 0 && (
        <ImagesContainer>
          {selectedProduct?.images.map((image, index) => (
            <img
              key={`${image.url}-${index}`}
              src={image.url}
              alt={image.name}
              onError={handleImageError}
            />
          ))}
        </ImagesContainer>
      )}
    </Container>
  );
};

export default ProductPage;
