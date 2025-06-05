"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Illustration from "../assets/illustration.svg";
import Logo from "../assets/logo.svg";
import { Button, Form, HomeContainer, HomeStyles, Input, InputGroup, Label, LeftSide, LogoBox, RightSide, Subtitle, Title } from "./styles/home";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (email === "teste@tropa.com" && senha === "123456") {
        router.push("/dash");
      } else {
        setErro("E-mail ou senha inválidos.");
      }
    }, 1000);
  }
  return (
    <HomeStyles>
      <HomeContainer>
        <LeftSide>
          <LogoBox>
            <Image src={Logo.src} alt="Logo Tropa Digital" width={150} height={50} />
          </LogoBox>
          <Title>Bem-vindo de volta</Title>
          <Subtitle>Entre com sua conta para acessar o painel.</Subtitle>
          <Form onSubmit={handleSubmit}>
            <Label htmlFor="email">E-mail</Label>
            <InputGroup>
              <Input
                id="email"
                type="email"
                placeholder="seunome@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </InputGroup>
            <Label htmlFor="password">Senha</Label>
            <InputGroup>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite aqui"
                value={senha}
                onChange={e => setSenha(e.target.value)}
                required
              />
              {showPassword ? (
                <FiEye
                  style={{ position: "absolute", right: 12, cursor: "pointer", color: "#c75a1b" }}
                  size={18}
                  onClick={() => setShowPassword(false)}
                  aria-label="Ocultar senha"
                />
              ) : (
                <FiEyeOff
                  style={{ position: "absolute", right: 12, cursor: "pointer", color: "#c75a1b" }}
                  size={18}
                  onClick={() => setShowPassword(true)}
                  aria-label="Mostrar senha"
                />
              )}
            </InputGroup>
            {erro && <span style={{ color: "#c75a1b", fontSize: 14 }}>{erro}</span>}
            <Button type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Enviar"}
            </Button>
          </Form>
        </LeftSide>
        <RightSide>
          <Image src={Illustration.src} alt="Ilustração de login"
            fill

            priority
          />
        </RightSide>
      </HomeContainer>
    </HomeStyles>
  );
}