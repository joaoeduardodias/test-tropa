"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiGrid, FiList, FiMenu, FiMoreVertical, FiPlus, FiPower, FiUser, FiUsers, FiX } from "react-icons/fi";
import Logo from "../../assets/logo.svg";
import {
  Backdrop,
  CloseButton,
  Container,
  Header,
  InsertButton,
  Main,
  MenuButton,
  PaginationWrapper,
  SearchInput,
  Sidebar,
  SidebarFooter,
  SidebarLogo,
  SidebarMenu,
  SidebarMenuItem,
  Table,
  TableActions,
  TableCard,
  TableCardTop,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  TableStatus,
  TableWrapper,
  Title,
  UserActions,
  UserAvatar,
  UserInfo,
  UserName,
  UserProfile,
  UserRole,
} from "./styles";

export default function DashPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();
  return (
    <Container>
      {drawerOpen && <Backdrop onClick={() => setDrawerOpen(false)} />}
      {!drawerOpen && (
        <MenuButton onClick={() => setDrawerOpen(true)}>
          <FiMenu size={25} />
        </MenuButton>
      )}
      <Sidebar $open={drawerOpen} onClick={() => setDrawerOpen(false)}>
        <CloseButton onClick={() => setDrawerOpen(false)}>
          <FiX size={25} />
        </CloseButton>
        <SidebarLogo>
          <Image src={Logo.src} alt="Logo" width={120} height={40} />
        </SidebarLogo>
        <SidebarMenu>
          <SidebarMenuItem $active>
            <FiGrid /> Dashboard
          </SidebarMenuItem>
          <SidebarMenuItem>
            <FiList /> Eventos
          </SidebarMenuItem>
          <SidebarMenuItem>
            <FiUsers /> Equipes
          </SidebarMenuItem>
          <SidebarMenuItem>
            <FiList /> Inscrições
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarFooter>
          <UserProfile>
            <UserAvatar src="https://github.com/joaoeduardodias.png" />
            <UserInfo>
              <UserName>João Dias</UserName>
              <UserRole>Administrador</UserRole>
            </UserInfo>
          </UserProfile>
          <UserActions>
            <FiUser /> Alterar dados
          </UserActions>
          <UserActions onClick={() => router.push("/")}>
            <FiPower /> Sair
          </UserActions>
        </SidebarFooter>
      </Sidebar>
      <Main>
        <Header>
          <span>Bem vindo de volta, <b>João Dias</b></span>
          <Title>Todos eventos</Title>
        </Header>
        <TableCard>
          <TableCardTop>
            <SearchInput placeholder="Buscar eventos" />
            <InsertButton><FiPlus color="#FFF" /> <span>Inserir novo</span></InsertButton>
          </TableCardTop>
          <TableWrapper>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeadCell>Nome de evento</TableHeadCell>
                  <TableHeadCell>Total de equipes</TableHeadCell>
                  <TableHeadCell>Status</TableHeadCell>
                  <TableHeadCell>Data</TableHeadCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <tbody>
                <TableRow>
                  <TableCell>Clube do Laço Coração Pantaneiro</TableCell>
                  <TableCell>10</TableCell>
                  <TableCell>
                    <TableStatus $active />
                    Ativo
                  </TableCell>
                  <TableCell>09 a 11 de Junho</TableCell>
                  <TableActions>
                    <FiMoreVertical />
                  </TableActions>
                </TableRow>
                <TableRow>
                  <TableCell>Clube do Laço Coração Pantaneiro</TableCell>
                  <TableCell>10</TableCell>
                  <TableCell>
                    <TableStatus $active />
                    Ativo
                  </TableCell>
                  <TableCell>09 a 11 de Junho</TableCell>
                  <TableActions>
                    <FiMoreVertical />
                  </TableActions>
                </TableRow>
              </tbody>
            </Table>
          </TableWrapper>
          <PaginationWrapper>
            <button>Anterior</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>Próxima</button>
          </PaginationWrapper>
        </TableCard>
      </Main>
    </Container >
  );
}