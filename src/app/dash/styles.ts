"use client";
import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f8f8f8;
`;
export const Backdrop = styled.div`
  @media (max-width: 900px) {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.32);
    z-index: 98;
    animation: fadeIn 0.2s;
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
  }
`;
export const MenuButton = styled.button`
  display: none;
  position: fixed;
  top: 18px;
  left: 18px;
  z-index: 100;
  background: #fff;
  border: none;
  border-radius: 50%;
  padding: 5px;
  box-shadow: 0 2px 8px #0001;
  cursor: pointer;
  @media (max-width: 900px) {
    display: block;
  }
`;
export const CloseButton = styled.button`
  display: none;
  position: absolute;
  top: 18px;
  right: 18px;
  background: transparent;
  border: none;
  border-radius: 50%;
  padding: 5px;
  cursor: pointer;
  z-index: 101;
  @media (max-width: 900px) {
    display: block;
  }
`;

export const Sidebar = styled.aside<{ $open?: boolean }>`
  width: 220px;
  background: #fff;
  border-right: 1px solid #f0f0f0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 0 16px 0;
  transition: transform 0.3s;
  z-index: 99;

  @media (max-width: 900px) {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    transform: translateX(-100%);
    box-shadow: 2px 0 16px #0002;
    ${({ $open }) =>
    $open &&
    css`
        transform: translateX(0);
      `}
  }
`;

export const SidebarLogo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 32px;
  @media(max-width: 900px) {
    margin-top: 30px;
  }
`;

export const SidebarMenu = styled.ul`
  list-style: none;
  padding: 0 15px;
  margin: 0;
  flex: 1;
`;

export const SidebarMenuItem = styled.li<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 32px;
  color: ${({ $active }) => ($active ? "#fff" : "#c75a1b")};
  background: ${({ $active }) => ($active ? "#c75a1b" : "transparent")};
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: 8px;
  transition: background 0.2s;
  &:hover {
    background: #f9e7df;
  }
`;

export const SidebarFooter = styled.div`
  padding: 0 16px;
  border-top: 1px solid #f0f0f0;
`;

export const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0 8px 0;
`;

export const UserAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 15px;
  border: 1px solid #c75a1b;
  object-fit: cover;
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const UserName = styled.span`
  font-weight: 600;
  font-size: 1rem;
`;

export const UserRole = styled.span`
  font-size: 0.85rem;
  color: #a3a3a3;
  font-weight: 300;
`;

export const UserActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #252525;
  font-size: 0.95rem;
  cursor: pointer;
  margin-bottom: 6px;
`;

export const Main = styled.main`
  flex: 1;
  padding: 30px;
`;

export const Header = styled.div`
  margin-bottom: 16px;
  span {
    color: #222;
    font-size: 1.1rem;
  }
  @media (max-width: 900px) {
    margin-left: 30px;
  }
`;

export const Title = styled.h2`
  color: #c75a1b;
  font-size: 1.3rem;
  font-weight: 700;
  margin: 8px 0 24px 0;

`;
export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  
`;

export const TableCard = styled.div`
  background: #fff;
  border-radius: 12px;
  border: 1px solid #09428F2B;
  padding: 32px 32px 24px 32px;
  margin-top: 8px;
  box-shadow: 0 2px 8px #0001;

`;
export const TableCardTop = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
  

`;

export const SearchInput = styled.input`
  background: #f6f6f6;
  border: none;
  border-radius: 24px;
  padding: 10px 16px;
  font-size: 1rem;
  width: 220px;
  outline: none;
  margin-right: 16px;
`;

export const InsertButton = styled.button`
  background: #c75a1b;
  color: #fff;
  border: none;
  border-radius: 24px;
  padding: 10px 16px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  &:hover {
    background: #a94a16;
  }
  @media (max-width: 600px) {
    & span {
      margin: 0;
      padding: 0;
      display: none;
    }
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 16px;
  min-width: 500px;
`;

export const TableHead = styled.thead`
  color: #e9b49a;
  font-weight: 600;
  font-size: 1rem;
  tr th {
    color: #e9b49a;
    font-weight: 600;
    font-size: 1rem;
    padding-bottom: 12px;
    background: transparent;
    border: none;
  }
`;

export const TableRow = styled.tr`
  border-bottom: 1px solid #CC62371A;
`;

export const TableCell = styled.td`
  padding: 12px 8px;
  color: #657593;
  font-size: 1rem;
  
`;
export const TableHeadCell = styled.td`
  padding: 12px 8px;
  color: #e9b49a;
  font-size: 1rem;
`;

export const TableStatus = styled.span<{ $active?: boolean }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $active }) => ($active ? "#36e336" : "#ccc")};
  margin-right: 8px;
  vertical-align: middle;
`;

export const TableActions = styled.td`
  text-align: right;
  color: #a94a16;
  cursor: pointer;
`;

export const PaginationWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  align-items: center;
  button {
    background: #fff;
    border: 1px solid #e3eaf2;
    border-radius: 20px;
    padding: 10px 14px;
    color: #a3a3a3;
    font-size: 1rem;
    cursor: pointer;
    &.active, &:hover {
      background: #c75a1b;
      color: #fff;
      border: none;
    }
  }
   @media (max-width: 600px) {
    justify-content: center;
    gap: 4px;
    button {
      padding: 6px 10px;
      font-size: 0.95rem;
    }
  }
`;