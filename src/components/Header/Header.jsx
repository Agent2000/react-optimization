import { Anchor, Burger, Button, Container, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MantineLogo } from "@mantinex/mantine-logo";
import classes from "./Header.module.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authProvider";

const links = [
  { link: "/", label: "Главная" },
  { link: "/characterList", label: "Герои" },
  { link: "/episodes", label: "Эпизоды" },
  { link: "/locations", label: "Локации" },
];

export function HeaderComponent() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [opened, { toggle }] = useDisclosure(false);

  const items = links.map((link) => (
    <Anchor
      key={link.label}
      component={NavLink}
      to={link.link}
      className={({ isActive }) => (isActive ? classes.linkActive : classes.link)}
    >
      {link.label}
    </Anchor>
  ));

  const handleLogin = () => {
    navigate("/login");
  };

  const handleSignout = () => {
    auth.signout(() => {
      navigate("/");
    });
  };

  return (
    <header className={classes.header}>
      <Container size="md" className={classes.inner}>
        <Group justify="space-between" w="100%">
          <Group gap={5}>
            <MantineLogo size={28} />

            <Group gap={5} visibleFrom="xs">
              {items}
            </Group>
          </Group>
          <Group gap="sm">
            <Group visibleFrom="sm">
              {!auth.user && "Авторизуйтесь!"}
              {!auth.user && (
                <Button onClick={handleLogin} variant="default">
                  Log in
                </Button>
              )}
              {auth.user && <Button onClick={handleSignout}>Sign up</Button>}
            </Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="xs" size="sm" />
          </Group>
        </Group>
      </Container>
    </header>
  );
}
