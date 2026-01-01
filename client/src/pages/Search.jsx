import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import { SearchRounded, CancelRounded, LocalFireDepartmentRounded } from "@mui/icons-material";
import ProductCard from "../components/cards/ProductCard";
import { getAllProducts } from "../api";
import { CircularProgress } from "@mui/material";

// --- Animations ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- Styled Components ---

const Container = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  background: ${({ theme }) => theme.bg};
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

// A beautiful gradient background for the top section
const HeroSection = styled.div`
  width: 100%;
  padding: 60px 20px 100px 20px; /* Extra bottom padding for overlap */
  background: linear-gradient(
    135deg, 
    ${({ theme }) => theme.primary + '20'} 0%, 
    ${({ theme }) => theme.bg} 100%
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
`;

const Title = styled.h1`
  font-size: 42px;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  letter-spacing: -1px;
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  max-width: 500px;
  line-height: 1.5;
`;

// Floating Search Bar with Glassmorphism
const SearchWrapper = styled.div`
  width: 100%;
  max-width: 800px;
  margin-top: -50px; /* Overlap the hero section */
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  z-index: 2;
`;

const SearchBar = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.card}; /* Fallback */
  background: rgba(255, 255, 255, 0.9); /* Glass effect base (adjust for dark mode if needed) */
  backdrop-filter: blur(10px);
  border-radius: 60px;
  padding: 16px 28px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid ${({ theme }) => theme.primary + '30'};
  transition: all 0.4s ease;

  &:focus-within {
    transform: translateY(-5px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.12);
    border-color: ${({ theme }) => theme.primary};
  }
  
  /* Dark mode override if your theme.card is dark */
  ${({ theme }) => theme.bg === '#1a1a1a' && css`
      background: ${theme.card};
      border: 1px solid ${theme.text_secondary + 20};
  `}
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  font-size: 20px;
  color: ${({ theme }) => theme.text_primary};
  background: transparent;
  margin-left: 16px;
  font-weight: 500;
  &::placeholder {
    color: ${({ theme }) => theme.text_secondary + 80};
  }
`;

// Stylish Filter Chips
const QuickFilters = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Chip = styled.button`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.primary + '20'};
  padding: 10px 20px;
  border-radius: 30px;
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 8px 20px ${({ theme }) => theme.primary + '40'};
    border-color: transparent;
  }

  svg {
    font-size: 18px;
  }
`;

const ResultsContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 40px 20px 80px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 400px;
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
  justify-content: center;
  width: 100%;
  animation: ${fadeIn} 0.6s ease-out;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: 60px;
  animation: ${fadeIn} 0.5s ease;
  text-align: center;
`;

const EmptyImage = styled.img`
  width: 140px;
  opacity: 0.6;
  filter: grayscale(100%);
  transition: all 0.5s ease;
  &:hover {
    filter: grayscale(0%);
    opacity: 1;
    transform: scale(1.05);
  }
`;

const Search = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Popular search tags
  const popularTags = ["Milk", "Sugar", "Rice", "Soap", "Beverages"];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await getAllProducts();
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (query === "") {
      setFilteredProducts([]);
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = products.filter((product) => {
        const inTitle = product.title?.toLowerCase().includes(lowerQuery);
        const inName = product.name?.toLowerCase().includes(lowerQuery);
        const inDesc = product.desc?.toLowerCase().includes(lowerQuery);
        const inCategory = product.category?.some(cat => cat.toLowerCase().includes(lowerQuery));
        return inTitle || inName || inDesc || inCategory;
      });
      setFilteredProducts(filtered);
    }
  }, [query, products]);

  return (
    <Container>
      {/* 1. Hero Section for Visual Impact */}
      <HeroSection>
        <Title>What are you looking for?</Title>
        <Subtitle>
          Browse our fresh grocery collection. Search by name, category, or description.
        </Subtitle>
      </HeroSection>

      {/* 2. Floating Search Bar Overlapping Hero */}
      <SearchWrapper>
        <SearchBar>
          <SearchRounded sx={{ color: "inherit", fontSize: "32px", opacity: 0.5 }} />
          <SearchInput
            type="text"
            placeholder="Search 'Fresh Milk'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <CancelRounded 
              sx={{ cursor: "pointer", opacity: 0.5, fontSize: "28px", '&:hover': { opacity: 1 } }} 
              onClick={() => setQuery("")}
            />
          )}
        </SearchBar>

        {/* 3. Quick Chips with Hover Glow */}
        {query.length === 0 && (
          <QuickFilters>
            {popularTags.map((tag) => (
              <Chip key={tag} onClick={() => setQuery(tag)}>
                <LocalFireDepartmentRounded /> {tag}
              </Chip>
            ))}
          </QuickFilters>
        )}
      </SearchWrapper>

      {/* 4. Results Grid with Fade In Animation */}
      <ResultsContainer>
        {loading ? (
          <CircularProgress size={50} thickness={4} style={{ marginTop: "40px", color: 'inherit' }} />
        ) : (
          <Grid>
            {query.length > 0 ? (
               filteredProducts.length > 0 ? (
                 filteredProducts.map((product) => (
                   <ProductCard key={product._id} product={product} />
                 ))
               ) : (
                 <EmptyState>
                   <EmptyImage src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png" alt="No results" />
                   <h3 style={{ fontSize: "22px", margin: "10px 0 0 0" }}>No matches found</h3>
                   <p style={{ color: "#888" }}>Try checking your spelling or use a generic term.</p>
                 </EmptyState>
               )
            ) : (
              <EmptyState>
                 <EmptyImage src="https://cdn-icons-png.flaticon.com/512/7486/7486803.png" alt="Start Searching" />
                 <h3 style={{ fontSize: "22px", margin: "10px 0 0 0" }}>Ready to search?</h3>
                 <p style={{ color: "#888" }}>Type a product name above to see results instantly.</p>
              </EmptyState>
            )}
          </Grid>
        )}
      </ResultsContainer>
    </Container>
  );
};

export default Search;