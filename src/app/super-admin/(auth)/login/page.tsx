"use client";
import { useState } from "react";
import {
  Anchor,
  Box,
  Button,
  Divider,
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

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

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
          <form className="pt-15">
            <Stack gap="md">
              <TextInput
                label="Email"
                placeholder="you@example.com"
                type="email"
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
                required
                value={password}
                onChange={(e) => setPassword(e.currentTarget.value)}
                classNames={{
                  label: "!text-sm !font-semibold !mb-1 !text-gray-400",
                  input: "!h-10 !rounded-md !border !bg-white !text-[#192c3c]",
                  innerInput: "!text-[#192c3c]",
                }}
              />

              <Button
                type="submit"
                fullWidth
                radius="xl"
                className="mt-5! h-11! bg-[#c62828]! text-sm! font-semibold! hover:bg-[#a91f1f]!"
              >
                Continue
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
