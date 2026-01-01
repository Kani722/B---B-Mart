import React, { useEffect, useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { addToCart, deleteFromCart, getCart, placeOrder, clearCart } from "../api";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { DeleteOutline, Add, Remove, ShoppingCartOutlined } from "@mui/icons-material";

const Container = styled.div`
  padding: 24px 30px;
  padding-bottom: 200px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
`;

const Section = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  margin: 0;
  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  width: 100%;
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const CartItemCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.shadow};
  border-radius: 16px;
  padding: 20px;
  display: flex;
  gap: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px ${({ theme }) => theme.shadow};
  
  &:hover {
    box-shadow: 0 4px 16px ${({ theme }) => theme.shadow};
    transform: translateY(-2px);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    padding: 16px;
  }
`;

const ProductImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  background: ${({ theme }) => theme.bgLight};
  @media (max-width: 600px) {
    width: 100%;
    height: 200px;
  }
`;

const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ProductName = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin: 0;
  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const ProductDescription = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProductActions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.shadow};
  border-radius: 12px;
  padding: 8px 12px;
`;

const QuantityButton = styled.button`
  background: ${({ theme }) => theme.secondary};
  color: white;
  border: none;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ theme }) => theme.primary};
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Quantity = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  min-width: 30px;
  text-align: center;
`;

const PriceSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  @media (max-width: 600px) {
    flex-direction: row;
    justify-content: space-between;
    width: 100%;
  }
`;

const Price = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.secondary};
  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

const DeleteButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.red};
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ theme }) => theme.red + "20"};
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const CheckoutCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.shadow};
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 16px ${({ theme }) => theme.shadow};
  position: sticky;
  top: 20px;
  height: fit-content;
  @media (max-width: 1024px) {
    position: static;
  }
`;

const CheckoutSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 24px;
`;

const SectionTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  margin: 0 0 12px 0;
  padding-bottom: 12px;
  border-bottom: 2px solid ${({ theme }) => theme.shadow};
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
`;

const TotalRow = styled(SummaryRow)`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  border-top: 2px solid ${({ theme }) => theme.shadow};
  padding-top: 16px;
  margin-top: 8px;
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  text-align: center;
  gap: 24px;
`;

const EmptyCartIcon = styled(ShoppingCartOutlined)`
  font-size: 120px !important;
  color: ${({ theme }) => theme.text_secondary + "40"};
`;

const EmptyCartText = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const EmptyCartSubtext = styled.div`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const [products, setProducts] = useState([]);
  const [buttonLoad, setButtonLoad] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [clearingCart, setClearingCart] = useState(false);

  const [deliveryDetails, setDeliveryDetails] = useState({
    firstName: "",
    lastName: "",
    emailAddress: "",
    phoneNumber: "",
    completeAddress: "",
  });

  const getProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    try {
      const res = await getCart(token);
      setProducts(res.data);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to load cart",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const addCart = async (id) => {
    const token = localStorage.getItem("krist-app-token");
    try {
      await addToCart(token, { productId: id, quantity: 1 });
      dispatch(
        openSnackbar({
          message: "Product added to cart",
          severity: "success",
        })
      );
      setReload(!reload);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to add product",
          severity: "error",
        })
      );
    }
  };

  const removeCart = async (id, quantity, type) => {
    const token = localStorage.getItem("krist-app-token");
    setDeletingItem(id);
    
    try {
      const payload = { productId: id };
      if (type !== "full" && quantity > 0) {
        payload.quantity = 1;
      }
      
      await deleteFromCart(token, payload);
      
      dispatch(
        openSnackbar({
          message: type === "full" 
            ? "Product removed from cart" 
            : "Quantity updated",
          severity: "success",
        })
      );
      setReload(!reload);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to update cart",
          severity: "error",
        })
      );
    } finally {
      setDeletingItem(null);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm("Are you sure you want to clear all items from your cart?")) {
      setClearingCart(true);
      const token = localStorage.getItem("krist-app-token");
      try {
        await clearCart(token);
        dispatch(
          openSnackbar({
            message: "Cart cleared successfully",
            severity: "success",
          })
        );
        setReload(!reload);
      } catch (err) {
        dispatch(
          openSnackbar({
            message: err.response?.data?.message || "Failed to clear cart",
            severity: "error",
          })
        );
      } finally {
        setClearingCart(false);
      }
    }
  };

  const calculateSubtotal = () => {
    return products.reduce(
      (total, item) => total + (item.quantity * (item?.product?.price?.org || 0)),
      0
    );
  };

  const calculateDelivery = () => {
    const subtotal = calculateSubtotal();
    return subtotal > 50 ? 0 : 5.99; // Free delivery over $50
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateDelivery();
  };

  useEffect(() => {
    getProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload]);

  const convertAddressToString = (addressObj) => {
    return `${addressObj.firstName} ${addressObj.lastName}, ${addressObj.completeAddress}, ${addressObj.phoneNumber}, ${addressObj.emailAddress}`;
  };

  const PlaceOrder = async () => {
    setButtonLoad(true);
    try {
      const isDeliveryDetailsFilled =
        deliveryDetails.firstName &&
        deliveryDetails.lastName &&
        deliveryDetails.completeAddress &&
        deliveryDetails.phoneNumber &&
        deliveryDetails.emailAddress;

      if (!isDeliveryDetailsFilled) {
        dispatch(
          openSnackbar({
            message: "Please fill in all required delivery details.",
            severity: "warning",
          })
        );
        setButtonLoad(false);
        return;
      }
      
      if (products.length === 0) {
        dispatch(
          openSnackbar({
            message: "Your cart is empty",
            severity: "warning",
          })
        );
        setButtonLoad(false);
        return;
      }

      const token = localStorage.getItem("krist-app-token");
      const totalAmount = calculateTotal().toFixed(2);
      
      // Format products for order - extract product IDs from populated cart items
      const orderProducts = products.map((item) => ({
        product: item.product?._id || item.product?.id || item.product,
        quantity: item.quantity || 1,
      }));
      
      const orderDetails = {
        products: orderProducts,
        address: convertAddressToString(deliveryDetails),
        totalAmount,
      };

      await placeOrder(token, orderDetails);

      dispatch(
        openSnackbar({
          message: "Order placed successfully!",
          severity: "success",
        })
      );
      
      // Clear delivery details
      setDeliveryDetails({
        firstName: "",
        lastName: "",
        emailAddress: "",
        phoneNumber: "",
        completeAddress: "",
      });
      
      setReload(!reload);
    } catch (error) {
      dispatch(
        openSnackbar({
          message: error.response?.data?.message || "Failed to place order. Please try again.",
          severity: "error",
        })
      );
    } finally {
      setButtonLoad(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <Section>
          <div style={{ display: "flex", justifyContent: "center", padding: "100px 0" }}>
            <CircularProgress />
          </div>
        </Section>
      </Container>
    );
  }

  return (
    <Container>
      <Section>
        <Title>🛒 Shopping Cart</Title>
        
        {products.length === 0 ? (
          <EmptyCart>
            <EmptyCartIcon />
            <div>
              <EmptyCartText>Your cart is empty</EmptyCartText>
              <EmptyCartSubtext>Add some items to get started!</EmptyCartSubtext>
            </div>
            <Button text="Continue Shopping" onClick={() => navigate("/shop")} />
          </EmptyCart>
        ) : (
          <Wrapper>
            <CartItems>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <Title style={{ margin: 0, fontSize: "24px" }}>
                  Cart Items ({products.length})
                </Title>
                <Button
                  text={clearingCart ? "Clearing..." : "Clear All"}
                  onClick={handleClearCart}
                  isLoading={clearingCart}
                  isDisabled={clearingCart || products.length === 0}
                  outlined
                  small
                />
              </div>
              {products.map((item) => (
                <CartItemCard key={item.product?._id}>
                  <ProductImage src={item?.product?.img} alt={item?.product?.title} />
                  <ProductInfo>
                    <ProductName>{item?.product?.title || item?.product?.name}</ProductName>
                    {item?.product?.desc && (
                      <ProductDescription>{item?.product?.desc}</ProductDescription>
                    )}
                    <ProductActions>
                      <QuantityControl>
                        <QuantityButton
                          onClick={() => removeCart(item?.product?._id, item?.quantity - 1, "reduce")}
                          disabled={item?.quantity <= 1 || deletingItem === item?.product?._id}
                        >
                          <Remove style={{ fontSize: "18px" }} />
                        </QuantityButton>
                        <Quantity>{item?.quantity}</Quantity>
                        <QuantityButton
                          onClick={() => addCart(item?.product?._id)}
                          disabled={deletingItem === item?.product?._id}
                        >
                          <Add style={{ fontSize: "18px" }} />
                        </QuantityButton>
                      </QuantityControl>
                      <PriceSection>
                        <Price>
                          ${(item.quantity * (item?.product?.price?.org || 0)).toFixed(2)}
                        </Price>
                        <DeleteButton
                          onClick={() => removeCart(item?.product?._id, 0, "full")}
                          disabled={deletingItem === item?.product?._id}
                          title="Remove from cart"
                        >
                          <DeleteOutline />
                        </DeleteButton>
                      </PriceSection>
                    </ProductActions>
                  </ProductInfo>
                </CartItemCard>
              ))}
            </CartItems>

            <CheckoutCard>
              <CheckoutSection>
                <SectionTitle>Order Summary</SectionTitle>
                <SummaryRow>
                  <span>Subtotal ({products.length} {products.length === 1 ? "item" : "items"})</span>
                  <span style={{ fontWeight: 600 }}>${calculateSubtotal().toFixed(2)}</span>
                </SummaryRow>
                <SummaryRow>
                  <span>Delivery</span>
                  <span style={{ fontWeight: 600 }}>
                    {calculateDelivery() === 0 ? (
                      <span style={{ color: "#00ff6a" }}>FREE</span>
                    ) : (
                      `$${calculateDelivery().toFixed(2)}`
                    )}
                  </span>
                </SummaryRow>
                {calculateSubtotal() < 50 && (
                  <div style={{ fontSize: "12px", color: "#e8ba00", padding: "8px 0" }}>
                    Add ${(50 - calculateSubtotal()).toFixed(2)} more for free delivery!
                  </div>
                )}
                <TotalRow>
                  <span>Total</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </TotalRow>
              </CheckoutSection>

              <CheckoutSection>
                <SectionTitle>Delivery Details</SectionTitle>
                <FormRow>
                  <TextInput
                    small
                    placeholder="First Name *"
                    value={deliveryDetails.firstName}
                    handelChange={(e) =>
                      setDeliveryDetails({
                        ...deliveryDetails,
                        firstName: e.target.value,
                      })
                    }
                  />
                  <TextInput
                    small
                    placeholder="Last Name *"
                    value={deliveryDetails.lastName}
                    handelChange={(e) =>
                      setDeliveryDetails({
                        ...deliveryDetails,
                        lastName: e.target.value,
                      })
                    }
                  />
                </FormRow>
                <TextInput
                  small
                  value={deliveryDetails.emailAddress}
                  handelChange={(e) =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      emailAddress: e.target.value,
                    })
                  }
                  placeholder="Email Address *"
                  type="email"
                />
                <TextInput
                  small
                  value={deliveryDetails.phoneNumber}
                  handelChange={(e) =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      phoneNumber: e.target.value,
                    })
                  }
                  placeholder="Phone Number * (+94 XXX XXX XXXX)"
                />
                <TextInput
                  small
                  textArea
                  rows="4"
                  handelChange={(e) =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      completeAddress: e.target.value,
                    })
                  }
                  value={deliveryDetails.completeAddress}
                  placeholder="Complete Address * (Street, City, State, ZIP Code)"
                />
              </CheckoutSection>

              <Button
                text="Place Order"
                onClick={PlaceOrder}
                isLoading={buttonLoad}
                isDisabled={buttonLoad}
              />
            </CheckoutCard>
          </Wrapper>
        )}
      </Section>
    </Container>
  );
};

export default Cart;
