import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { CircularProgress } from "@mui/material";
import { AddRounded, EditRounded, DeleteRounded, ArrowBackRounded } from "@mui/icons-material";
import Button from "../components/Button";
import TextInput from "../components/TextInput";
import { getAllProducts, addProduct, updateProductAdmin, deleteProductAdmin } from "../api";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import ProductCard from "../components/cards/ProductCard";

const Container = styled.div`
  padding: 40px 30px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const FormModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const FormContainer = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  padding: 32px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const FormHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FormTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const CloseButton = styled.div`
  cursor: pointer;
  color: ${({ theme }) => theme.text_secondary};
  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
  margin-top: 30px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const AdminProducts = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    desc: "",
    img: "",
    price: { org: 0, mrp: 0, off: 0 },
    sizes: [],
    category: [],
  });
  const [sizeInput, setSizeInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("");

  useEffect(() => {
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/");
      return;
    }
    fetchProducts();
  }, [currentUser, navigate]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await getAllProducts("");
      setProducts(res.data);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: "Failed to load products",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddSize = () => {
    if (sizeInput.trim() && !formData.sizes.includes(sizeInput.trim())) {
      setFormData({ ...formData, sizes: [...formData.sizes, sizeInput.trim()] });
      setSizeInput("");
    }
  };

  const handleRemoveSize = (size) => {
    setFormData({ ...formData, sizes: formData.sizes.filter((s) => s !== size) });
  };

  const handleAddCategory = () => {
    if (categoryInput.trim() && !formData.category.includes(categoryInput.trim())) {
      setFormData({ ...formData, category: [...formData.category, categoryInput.trim()] });
      setCategoryInput("");
    }
  };

  const handleRemoveCategory = (cat) => {
    setFormData({ ...formData, category: formData.category.filter((c) => c !== cat) });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "error" }));
      return;
    }

    try {
      if (editingProduct) {
        await updateProductAdmin(token, editingProduct._id, formData);
        dispatch(openSnackbar({ message: "Product updated successfully", severity: "success" }));
      } else {
        await addProduct(token, [formData]);
        dispatch(openSnackbar({ message: "Product added successfully", severity: "success" }));
      }
      setShowForm(false);
      resetForm();
      fetchProducts();
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to save product",
          severity: "error",
        })
      );
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title || "",
      name: product.name || "",
      desc: product.desc || "",
      img: product.img || "",
      price: product.price || { org: 0, mrp: 0, off: 0 },
      sizes: product.sizes || [],
      category: product.category || [],
    });
    setShowForm(true);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    const token = localStorage.getItem("krist-app-token");
    try {
      await deleteProductAdmin(token, productId);
      dispatch(openSnackbar({ message: "Product deleted successfully", severity: "success" }));
      fetchProducts();
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to delete product",
          severity: "error",
        })
      );
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      name: "",
      desc: "",
      img: "",
      price: { org: 0, mrp: 0, off: 0 },
      sizes: [],
      category: [],
    });
    setEditingProduct(null);
    setSizeInput("");
    setCategoryInput("");
  };

  if (!currentUser || currentUser.role !== "admin") {
    return null;
  }

  return (
    <Container>
      <Header>
        <Title>
          <ArrowBackRounded
            sx={{ fontSize: "32px", cursor: "pointer" }}
            onClick={() => navigate("/admin")}
          />
          Manage Products
        </Title>
        <Button
          text="Add Product"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          leftIcon={<AddRounded sx={{ fontSize: "18px" }} />}
        />
      </Header>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
          <CircularProgress />
        </div>
      ) : (
        <ProductGrid>
          {products.map((product) => (
            <div key={product._id} style={{ position: "relative" }}>
              <ProductCard product={product} />
              <ActionButtons
                style={{
                  position: "absolute",
                  bottom: "10px",
                  right: "10px",
                  gap: "8px",
                }}
              >
                <Button
                  small
                  onClick={() => handleEdit(product)}
                  leftIcon={<EditRounded sx={{ fontSize: "16px" }} />}
                />
                <Button
                  small
                  type="secondary"
                  onClick={() => handleDelete(product._id)}
                  leftIcon={<DeleteRounded sx={{ fontSize: "16px" }} />}
                />
              </ActionButtons>
            </div>
          ))}
        </ProductGrid>
      )}

      {showForm && (
        <FormModal onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <FormContainer>
            <FormHeader>
              <FormTitle>{editingProduct ? "Edit Product" : "Add New Product"}</FormTitle>
              <CloseButton onClick={() => setShowForm(false)}>
                <ArrowBackRounded />
              </CloseButton>
            </FormHeader>

            <TextInput
              label="Title *"
              placeholder="Product title"
              value={formData.title}
              handelChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />

            <TextInput
              label="Name *"
              placeholder="Product name"
              value={formData.name}
              handelChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />

            <TextInput
              label="Description *"
              placeholder="Product description"
              value={formData.desc}
              handelChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              textArea
              rows={4}
            />

            <TextInput
              label="Image URL *"
              placeholder="Product image URL"
              value={formData.img}
              handelChange={(e) => setFormData({ ...formData, img: e.target.value })}
            />

            <FormGrid>
              <TextInput
                label="Price (Original) *"
                placeholder="0"
                value={formData.price.org}
                handelChange={(e) =>
                  setFormData({
                    ...formData,
                    price: { ...formData.price, org: parseFloat(e.target.value) || 0 },
                  })
                }
              />

              <TextInput
                label="MRP"
                placeholder="0"
                value={formData.price.mrp}
                handelChange={(e) =>
                  setFormData({
                    ...formData,
                    price: { ...formData.price, mrp: parseFloat(e.target.value) || 0 },
                  })
                }
              />

              <TextInput
                label="Discount %"
                placeholder="0"
                value={formData.price.off}
                handelChange={(e) =>
                  setFormData({
                    ...formData,
                    price: { ...formData.price, off: parseFloat(e.target.value) || 0 },
                  })
                }
              />
            </FormGrid>

            <div>
              <TextInput
                label="Sizes"
                placeholder="Add size (e.g., Small, Medium)"
                value={sizeInput}
                handelChange={(e) => setSizeInput(e.target.value)}
              />
              <Button
                small
                text="Add Size"
                onClick={handleAddSize}
                style={{ marginTop: "8px" }}
              />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                {formData.sizes.map((size) => (
                  <div
                    key={size}
                    style={{
                      padding: "6px 12px",
                      background: "#f0f0f0",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {size}
                    <span
                      onClick={() => handleRemoveSize(size)}
                      style={{ cursor: "pointer", color: "red" }}
                    >
                      ×
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <TextInput
                label="Categories"
                placeholder="Add category"
                value={categoryInput}
                handelChange={(e) => setCategoryInput(e.target.value)}
              />
              <Button
                small
                text="Add Category"
                onClick={handleAddCategory}
                style={{ marginTop: "8px" }}
              />
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                {formData.category.map((cat) => (
                  <div
                    key={cat}
                    style={{
                      padding: "6px 12px",
                      background: "#f0f0f0",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {cat}
                    <span
                      onClick={() => handleRemoveCategory(cat)}
                      style={{ cursor: "pointer", color: "red" }}
                    >
                      ×
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Button text={editingProduct ? "Update Product" : "Add Product"} onClick={handleSubmit} />
          </FormContainer>
        </FormModal>
      )}
    </Container>
  );
};

export default AdminProducts;

