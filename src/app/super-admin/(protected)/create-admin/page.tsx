"use client";

import { api } from "@/lib/api/client";
import {
  Alert,
  Button,
  Card,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconCheck, IconInfoCircle } from "@tabler/icons-react";
import { useState } from "react";

export default function CreateAdminPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await api.post("/admin/auth/signup", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (!response.success) {
        setErrorMessage(response.message ?? "Unable to create the admin.");
        return;
      }

      setName("");
      setEmail("");
      setPassword("");
      setSuccessMessage(response.message ?? "Admin created successfully.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to create the admin. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <Title order={1} className="text-2xl! text-[#192c3c]!">
        Create admin
      </Title>
      <Text c="dimmed" mt={4}>
        Add a platform administrator who can access the portal.
      </Text>

      <Card withBorder radius="md" mt="xl" p="lg">
        <form onSubmit={handleSubmit}>
          <Stack gap="md">
            <TextInput
              label="Name"
              placeholder="Jane Doe"
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(event) => setName(event.currentTarget.value)}
            />

            <TextInput
              label="Email"
              placeholder="admin@example.com"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
            />

            <PasswordInput
              label="Password"
              placeholder="Create a password"
              autoComplete="new-password"
              required
              minLength={4}
              maxLength={72}
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
            />

            {errorMessage && (
              <Alert color="red" icon={<IconInfoCircle size={16} />}>
                {errorMessage}
              </Alert>
            )}

            {successMessage && (
              <Alert color="green" icon={<IconCheck size={16} />}>
                {successMessage}
              </Alert>
            )}

            <Button type="submit" loading={isSubmitting}>
              Create admin
            </Button>
          </Stack>
        </form>
      </Card>
    </div>
  );
}
