"use client";

import { Button, Stack, Text } from "@mantine/core";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <Stack
      w={{ base: "100%", md: "40%", lg: "30%" }}
      mx="auto"
      p="lg"
      h={'100dvh'}
      bg={'#f3f3f3'}
      justify="center"
      align="center"
    >
      <Text ta="center" size="md" c="dimmed">
        To see the Navbar Demo. Click the button below to explore it.
      </Text>

      <Button
        fullWidth
        onClick={() => router.push("/app/home/")}
      >
        Go to Navbar Demo
      </Button>
    </Stack>
  );
}
