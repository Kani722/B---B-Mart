import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AdminPanelSettingsRounded, Inventory2Rounded, PeopleRounded, ShoppingCartRounded } from "@mui/icons-material";
import Button from "../components/Button";

const Container = styled.div`
  padding: 40px 30px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
`;

const Header = styled.div`
  width: 100%;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: center;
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

const DashboardGrid = styled.div`
  width: 100%;
  max-width: 1400px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
`;

const DashboardCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.shadow};
  border-radius: 16px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px ${({ theme }) => theme.shadow + "20"};

  &:hover {
    box-shadow: 0 4px 16px ${({ theme }) => theme.shadow + "40"};
    transform: translateY(-4px);
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary + "15"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.primary};
`;

const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  text-align: center;
`;

const CardDescription = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  text-align: center;
`;

const Admin = () => {
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    // Check if user is admin
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/");
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== "admin") {
    return null;
  }

  return (
    <Container>
      <Header>
        <Title>
          <AdminPanelSettingsRounded sx={{ fontSize: "36px", color: "inherit" }} />
          Admin Dashboard
        </Title>
        <Subtitle>Manage your e-commerce platform</Subtitle>
      </Header>

      <DashboardGrid>
        <DashboardCard onClick={() => navigate("/admin/products")}>
          <IconWrapper>
            <Inventory2Rounded sx={{ fontSize: "48px" }} />
          </IconWrapper>
          <CardTitle>Manage Products</CardTitle>
          <CardDescription>Add, edit, or delete products from your store</CardDescription>
        </DashboardCard>

        <DashboardCard onClick={() => navigate("/admin/users")}>
          <IconWrapper>
            <PeopleRounded sx={{ fontSize: "48px" }} />
          </IconWrapper>
          <CardTitle>Manage Users</CardTitle>
          <CardDescription>View and manage all registered users</CardDescription>
        </DashboardCard>

        <DashboardCard onClick={() => navigate("/Orders")}>
          <IconWrapper>
            <ShoppingCartRounded sx={{ fontSize: "48px" }} />
          </IconWrapper>
          <CardTitle>View Orders</CardTitle>
          <CardDescription>View all customer orders</CardDescription>
        </DashboardCard>
      </DashboardGrid>
    </Container>
  );
};

export default Admin;

