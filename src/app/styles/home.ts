"use client";
import { FiEye } from "react-icons/fi";
import styled from "styled-components";

export const HomeStyles = styled.main`
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fbff;
`;

export const HomeContainer = styled.div`
  width: 756px;
  max-width: 98vw;
  height: 498px;
  background: #fff;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  display: flex;
  overflow: hidden;
  padding: 10px;

  @media (max-width: 900px) {
    flex-direction: column;
    width: 98vw;
    height: auto;
    min-height: 100vh;
    border-radius: 0;
    box-shadow: none;
    padding: 0;
  }
`;

export const LeftSide = styled.div`
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: #fff;

  @media (max-width: 900px) {
    padding: 32px 16px 24px 16px;
    min-height: 320px;
  }
`;

export const LogoBox = styled.div`
  margin-bottom: 0;
   @media (max-width: 900px) {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 24px;
  }
`;

export const Title = styled.h2`
  color: #c75a1b;
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
`;

export const Subtitle = styled.p`
  color:#a3a3a3;
  font-size: 1rem;
  margin: 0;

  @media(max-width: 900px) {
    text-align: center;
    margin-bottom: 24px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px; 
`;
export const Label = styled.label`
  color: #c75a1b;
  font-size: 0.95rem;
  font-weight: 500;
  margin-top: 8px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: none;
  border-radius: 24px;
  background: #f6f6f6;
  font-size: 1rem;
  outline: none;
`;


export const InputGroup = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const EyeIcon = styled(FiEye)`
  position: absolute;
  right: 12px;
  color: #c75a1b;
  cursor: pointer;
`;

export const Button = styled.button`
  width: 100%;
  background: #c75a1b;
  color: #fff;
  border: none;
  border-radius: 24px;
  padding: 12px 0;
  font-size: 1.1rem;
  font-weight: 500;
  margin-top: 16px;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #a94a16;
  }
`;

export const RightSide = styled.div`
  flex: 1;
  height: 100%;
  position: relative;
  border-radius: 20px;
  background: #c75a1b;
   & img {
    margin-left: -40px;
    margin-bottom: 2px;
    object-fit: contain;
    object-position: left bottom; 
   }
     @media (max-width: 900px) {
    display: none;
  }
`;