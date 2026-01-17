import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

import { Box, Button, Center, Checkbox, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

export function Login1() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const handleSubmit1 = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const userName = formData.get("username");

    auth.signin(userName, () => {
      navigate(from, { replace: true });
    });
  };

  return (
    <form onSubmit={handleSubmit1}>
      <input type="text" name="username"></input>
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button type="submit">Войти</button>
      </div>
    </form>
  );
}

export function Login() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
    },
  });

  const handleSubmit = (values) => {
    const userName = values.name;
    auth.signin(userName, () => {
      navigate(from, { replace: true });
    });
  };

  return (
    <Center>
      <Box w={360}>
        <form onSubmit={form.onSubmit((values) => handleSubmit(values))}>
          <TextInput placeholder={"Имя"} key={form.key("name")} {...form.getInputProps("name")} />

          <Group justify="center" mt="md">
            <Button type="submit">Войти</Button>
          </Group>
        </form>
      </Box>
    </Center>
  );
}
