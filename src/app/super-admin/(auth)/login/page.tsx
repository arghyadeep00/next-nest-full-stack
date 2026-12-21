"use client";
import { useEffect, useState } from "react";
import {
  Anchor,
  Box,
  Button,
  Group,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconShieldCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api/super-admin/client";

type PlatformAdminIdentity = {
  uid: string;
  name: string;
  email: string;
  type: "ADMIN" | "SUPER_ADMIN";
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    void api
      .get<PlatformAdminIdentity>("/admin/auth/me")
      .then((response) => {
        if (response.data?.type === "SUPER_ADMIN") {
          router.replace("/super-admin/dashboard");
        }
      })
      .catch(() => undefined);
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await api.post<PlatformAdminIdentity>(
        "/admin/auth/login",
        {
          email: email.trim(),
          password,
        },
      );
      if (!response.success || response.data?.type !== "SUPER_ADMIN") {
        setErrorMessage(response.message ?? "Unable to sign in.");
        return;
      }

      router.replace("/super-admin/dashboard");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Box className="min-h-screen w-full bg-white flex items-center justify-center px-4 py-8">
      <Paper
        radius="md"
        shadow="md"
        className="w-full max-w-md overflow-hidden bg-[#192c3c] border border-gray-200"
      >
        <Box className="px-5 sm:px-9 pt-10">
          <Box className="flex items-center justify-center gap-2 rounded-md bg-white px-3 py-5">
            <IconShieldCheck
              size={76}
              stroke={1.5}
              className="text-[#192c3c] shrink-0"
            />
            <Box>
              <Title
                order={2}
                className="text-[23px]! sm:text-[27px]! font-extrabold! tracking-tight! text-[#192c3c]! leading-tight!"
              >
                INSPIRELY<span className="text-[#c62828]">MD</span>
              </Title>

              <Text className="text-[10px]! sm:text-[11px]! font-bold! tracking-[3px]! text-center! text-[#192c3c]!">
                VIRTUAL HEALTHCARE
              </Text>
            </Box>
          </Box>

          {/* Welcome Section */}
          <Stack align="center" gap={8} className="mt-10">
            <Title order={1} className="text-3xl! font-semibold! text-black!">
              Welcome Back
            </Title>

            <Text className="text-sm! text-black! text-center!">
              Sign in to manage your care with InspirelyMD.
            </Text>
          </Stack>

          {/* Login Form */}
          <form className="pt-15" onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput
                label="Email"
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                classNames={{
                  label: "!text-sm !font-semibold !mb-1 !text-gray-400",
                  input:
                    "!h-10 !rounded-md !border !bg-white !text-[#192c3c] placeholder:!text-gray-400",
                }}
              />

              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.currentTarget.value)}
                classNames={{
                  label: "!text-sm !font-semibold !mb-1 !text-gray-400",
                  input: "!h-10 !rounded-md !border !bg-white !text-[#192c3c]",
                  innerInput: "!text-[#192c3c]",
                }}
              />

              {errorMessage && (
                <Text c="red.3" size="sm" role="alert">
                  {errorMessage}
                </Text>
              )}

              <Button
                type="submit"
                fullWidth
                radius="xl"
                loading={isSubmitting}
                className="mt-5! h-11! bg-[#c62828]! text-sm! font-semibold! hover:bg-[#a91f1f]!"
              >
                {isSubmitting ? "Signing in..." : "Continue"}
              </Button>
            </Stack>
          </form>
        </Box>

        {/* Footer */}
        <Box className="mt-11 px-3 py-3">
          <Group justify="center" gap={7} wrap="wrap">
            <Anchor
              href="#"
              className="text-xs! text-[#8cb9e8]! hover:underline!"
            >
              Privacy Policy
            </Anchor>

            <Text className="text-xs! text-[#8cb9e8]!">•</Text>

            <Anchor
              href="#"
              className="text-xs! text-[#8cb9e8]! hover:underline!"
            >
              Terms of Service
            </Anchor>

            <Text className="text-xs! text-[#8cb9e8]!">•</Text>

            <Anchor
              href="#"
              className="text-xs! text-[#8cb9e8]! hover:underline!"
            >
              Business Associate Agreement
            </Anchor>
          </Group>
        </Box>
      </Paper>
    </Box>
  );
}
