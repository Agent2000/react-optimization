import { Anchor, Burger, Container, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MantineLogo } from "@mantinex/mantine-logo";
import classes from "./Header.module.css";
import { NavLink } from "react-router-dom";

const links = [
  { link: "/", label: "Главная" },
  { link: "/characterList", label: "Герои" },
  { link: "/episodes", label: "Эпизоды" },
  { link: "/locations", label: "Локации" },
];

export function HeaderComponent() {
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

  return (
    <header className={classes.header}>
      <Container size="md" className={classes.inner}>
        <MantineLogo size={28} />
        <Group gap={5} visibleFrom="xs">
          {items}
        </Group>

        <Burger opened={opened} onClick={toggle} hiddenFrom="xs" size="sm" />
      </Container>
    </header>
  );
}
