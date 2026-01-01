import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { CircularProgress } from "@mui/material";
import { ArrowBackRounded } from "@mui/icons-material";
import { getAllUsers } from "../api";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 40px 30px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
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

const UsersTable = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.shadow};
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  padding: 16px 24px;
  background: ${({ theme }) => theme.primary + "10"};
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  border-bottom: 1px solid ${({ theme }) => theme.shadow};

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1fr 1fr 1fr;
  padding: 16px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.shadow};
  align-items: center;

  &:hover {
    background: ${({ theme }) => theme.bg};
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
`;

const TableCell = styled.div`
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;

  @media (max-width: 768px) {
    &::before {
      content: attr(data-label) ": ";
      font-weight: 600;
      margin-right: 8px;
    }
  }
`;

const RoleBadge = styled.div`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ role, theme }) =>
    role === "admin" ? theme.primary + "20" : theme.text_secondary + "20"};
  color: ${({ role, theme }) =>
    role === "admin" ? theme.primary : theme.text_secondary};
`;

const AdminUsers = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/");
      return;
    }
    fetchUsers();
  }, [currentUser, navigate]);

  const fetchUsers = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "error" }));
      return;
    }

    try {
      const res = await getAllUsers(token);
      setUsers(res.data);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to load users",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser || currentUser.role !== "admin") {
    return null;
  }

  return (
    <Container>
      <Header>
        <ArrowBackRounded
          sx={{ fontSize: "32px", cursor: "pointer" }}
          onClick={() => navigate("/admin")}
        />
        <Title>Manage Users</Title>
      </Header>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
          <CircularProgress />
        </div>
      ) : (
        <UsersTable>
          <TableHeader>
            <div>Name</div>
            <div>Email</div>
            <div>Role</div>
            <div>Joined</div>
            <div>Orders</div>
          </TableHeader>
          {users.map((user) => (
            <TableRow key={user._id}>
              <TableCell data-label="Name">{user.name}</TableCell>
              <TableCell data-label="Email">{user.email}</TableCell>
              <TableCell data-label="Role">
                <RoleBadge role={user.role}>{user.role || "user"}</RoleBadge>
              </TableCell>
              <TableCell data-label="Joined">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "N/A"}
              </TableCell>
              <TableCell data-label="Orders">
                {user.orders ? user.orders.length : 0}
              </TableCell>
            </TableRow>
          ))}
        </UsersTable>
      )}
    </Container>
  );
};

export default AdminUsers;

