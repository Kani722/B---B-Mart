import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { getOrders } from "../api";
import { CircularProgress } from "@mui/material";
import { 
  ShoppingBagRounded, 
  ArrowForwardRounded, 
  ReceiptRounded,
  CheckCircleRounded,
  PendingRounded,
  CancelRounded
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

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

const OrdersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  animation: ${fadeIn} 0.6s ease-out;
`;

const OrderCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.shadow};
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px ${({ theme }) => theme.shadow + "20"};

  &:hover {
    box-shadow: 0 4px 16px ${({ theme }) => theme.shadow + "40"};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
`;

const OrderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const OrderId = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const OrderDate = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const OrderStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${({ theme, status }) => {
    const statusLower = (status || "").toLowerCase();
    if (statusLower.includes("completed") || statusLower.includes("delivered")) {
      return theme.primary + "15";
    } else if (statusLower.includes("cancelled") || statusLower.includes("canceled")) {
      return "#ff444415";
    } else {
      return "#ffaa0015";
    }
  }};
  color: ${({ theme, status }) => {
    const statusLower = (status || "").toLowerCase();
    if (statusLower.includes("completed") || statusLower.includes("delivered")) {
      return theme.primary;
    } else if (statusLower.includes("cancelled") || statusLower.includes("canceled")) {
      return "#ff4444";
    } else {
      return "#ffaa00";
    }
  }};
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
`;

const ProductItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: ${({ theme }) => theme.bg};
  border-radius: 8px;
`;

const ProductImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
`;

const ProductDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ProductName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ProductQuantity = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const ProductPrice = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const OrderFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.shadow};
  flex-wrap: wrap;
  gap: 12px;
`;

const TotalAmount = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const TotalLabel = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const TotalValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
`;

const AddressInfo = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  max-width: 300px;
  word-wrap: break-word;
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
  background: ${({ theme }) => theme.primary + "10"};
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

const Orders = () => {
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getOrdersData = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await getOrders(token);
      // Show all orders, sorted by newest first
      const allOrders = res.data.sort((a, b) => {
        const dateA = new Date(a.createdAt || a.updatedAt);
        const dateB = new Date(b.createdAt || b.updatedAt);
        return dateB - dateA; // Newest first
      });
      setOrders(allOrders);
    } catch (err) {
      console.error("Error fetching orders:", err);
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to load orders",
          severity: "error",
        })
      );
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrdersData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatAmount = (amount) => {
    if (!amount) return "$0.00";
    // Handle Decimal128 type from MongoDB
    const num = typeof amount === "string" ? parseFloat(amount) : parseFloat(amount.toString());
    return `$${num.toFixed(2)}`;
  };

  return (
    <Container>
      <Section>
        {/* Header Section */}
        <Header>
          <Title>
            <ReceiptRounded sx={{ fontSize: "36px", color: "inherit" }} />
            My Orders
          </Title>
          {!loading && orders.length > 0 && (
            <Subtitle>{orders.length} {orders.length === 1 ? "Order" : "Orders"}</Subtitle>
          )}
        </Header>

        {/* Content Section */}
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
            <CircularProgress />
          </div>
        ) : (
          <>
            {orders.length === 0 ? (
              <EmptyContainer>
                <EmptyIconWrapper>
                  <ShoppingBagRounded sx={{ fontSize: "60px" }} />
                </EmptyIconWrapper>
                <div>
                  <EmptyText>No orders yet</EmptyText>
                  <EmptySubtext>
                    Your orders will appear here once you place them.
                  </EmptySubtext>
                </div>
                <Button
                  text="Start Shopping"
                  onClick={() => navigate("/shop")}
                  icon={<ArrowForwardRounded sx={{ fontSize: "18px" }} />}
                />
              </EmptyContainer>
            ) : (
              <OrdersList>
                {orders.map((order) => (
                  <OrderCard key={order._id}>
                    <OrderHeader>
                      <OrderInfo>
                        <OrderId>Order ID: {order._id.slice(-8).toUpperCase()}</OrderId>
                        <OrderDate>Ordered on: {formatDate(order.createdAt)}</OrderDate>
                      </OrderInfo>
                      <OrderStatus status={order.status}>
                        {(() => {
                          const statusLower = (order.status || "").toLowerCase();
                          if (statusLower.includes("completed") || statusLower.includes("delivered")) {
                            return <CheckCircleRounded sx={{ fontSize: "18px" }} />;
                          } else if (statusLower.includes("cancelled") || statusLower.includes("canceled")) {
                            return <CancelRounded sx={{ fontSize: "18px" }} />;
                          } else {
                            return <PendingRounded sx={{ fontSize: "18px" }} />;
                          }
                        })()}
                        {order.status}
                      </OrderStatus>
                    </OrderHeader>

                    <ProductsList>
                      {order.products?.map((item, index) => (
                        <ProductItem key={index}>
                          {item.product?.img && (
                            <ProductImage
                              src={item.product.img}
                              alt={item.product.name || "Product"}
                            />
                          )}
                          <ProductDetails>
                            <ProductName>
                              {item.product?.name || item.product?.title || "Product"}
                            </ProductName>
                            <ProductQuantity>Quantity: {item.quantity || 1}</ProductQuantity>
                          </ProductDetails>
                          <ProductPrice>
                            {formatAmount(item.product?.price?.org || item.product?.price || 0)}
                          </ProductPrice>
                        </ProductItem>
                      ))}
                    </ProductsList>

                    <OrderFooter>
                      <TotalAmount>
                        <TotalLabel>Total Amount</TotalLabel>
                        <TotalValue>{formatAmount(order.total_amount)}</TotalValue>
                      </TotalAmount>
                      {order.address && (
                        <AddressInfo>
                          <strong>Delivery Address:</strong> {order.address}
                        </AddressInfo>
                      )}
                    </OrderFooter>
                  </OrderCard>
                ))}
              </OrdersList>
            )}
          </>
        )}
      </Section>
    </Container>
  );
};

export default Orders;

