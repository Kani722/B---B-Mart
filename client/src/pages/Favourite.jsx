import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import ProductCard from "../components/cards/ProductCard";
import { getFavourite } from "../api";
import { CircularProgress } from "@mui/material";
import { FavoriteBorderRounded, ArrowForwardRounded } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button"; // Assuming you have this component

// --- Animations ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- Styled Components ---
const Container = styled.div`
  padding: 40px 30px;
  min-height: 100vh;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  background: ${({ theme }) => theme.bg};
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
`;

const Section = styled.div`
  width: 100%;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: center;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

const Subtitle = styled.div`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  width: 100%;
  animation: ${fadeIn} 0.6s ease-out;
  @media (max-width: 750px) {
    gap: 16px;
  }
`;

// --- Empty State Components ---
const EmptyContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 60px 20px;
  text-align: center;
  animation: ${fadeIn} 0.5s ease;
`;

const EmptyIconWrapper = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary + '10'}; /* 10% opacity primary color */
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
`;

const EmptyText = styled.h3`
  font-size: 22px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const EmptySubtext = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  max-width: 400px;
  line-height: 1.5;
`;

const Favourite = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();

  const getProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    try {
      const res = await getFavourite(token);
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching favourites:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload]);

  return (
    <Container>
      <Section>
        {/* Header Section */}
        <Header>
          <Title>
            <FavoriteBorderRounded sx={{ fontSize: '36px', color: 'inherit' }} /> 
            Smart Basket
          </Title>
          {!loading && products.length > 0 && (
            <Subtitle>{products.length} Items saved for later</Subtitle>
          )}
        </Header>

        {/* Content Section */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <CircularProgress />
          </div>
        ) : (
          <>
            {products.length === 0 ? (
              <EmptyContainer>
                <EmptyIconWrapper>
                  <FavoriteBorderRounded sx={{ fontSize: '60px' }} />
                </EmptyIconWrapper>
                <div>
                  <EmptyText>Your wishlist is empty</EmptyText>
                  <EmptySubtext>
                    It looks like you haven't saved any products yet. Explore our shop and save your favourites!
                  </EmptySubtext>
                </div>
                <Button 
                  text="Start Shopping" 
                  onClick={() => navigate('/shop')} 
                  icon={<ArrowForwardRounded sx={{ fontSize: '18px' }} />}
                />
              </EmptyContainer>
            ) : (
              <CardWrapper>
                {products.map((product) => (
                  <ProductCard 
                    key={product._id} 
                    product={product} 
                    // Optional: Pass a function to trigger reload if user unfavourites an item
                    // onUnfavourite={() => setReload(!reload)} 
                  />
                ))}
              </CardWrapper>
            )}
          </>
        )}
      </Section>
    </Container>
  );
};

export default Favourite;