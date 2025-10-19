import type { FC } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";
import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  min-width: 300px;
  margin: auto;
  padding: 40px 20px;
  min-height: 100vh;
  background-color: #f0f4f8;
`;

const Title = styled.h1`
  color: #667eea;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 30px;
`;

const ProductGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 0;
`;

const ProductCard = styled(Link)`
  background: white;
  border-radius: 12px;
  padding: 24px;
  text-decoration: none;
  color: #333;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(-2px);
  }
`;

const ProductName = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  color: #667eea;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Home: FC = () => {
  return (
    <Container>
      <Title>Our Products</Title>
      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.name} to={"/product/" + product.name}>
            <ProductName>{product.name}</ProductName>
          </ProductCard>
        ))}
      </ProductGrid>
    </Container>
  );
};

export default Home;
