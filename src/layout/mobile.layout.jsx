
"use client";

import React from "react";
import { AppShell, Stack, useMantineColorScheme } from "@mantine/core";
import Bottom_Nav_Component from "@/components/bottom_nav.component";

export default function ERP_Mobile_layout({ children }) {
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <AppShell
      bg={isDark ? "dark.9" : "white"}
      header={{ height: 65 }}
      footer={{ height: 80 }}
      navbar={{
        width: 300,
        breakpoint: "md",
        collapsed: {
          desktop: true,
          mobile: true,
        },
      }}
    >
      <AppShell.Header>
          <Stack
            w={{ base: "100%", md: "40%", lg: "30%" }}
            mx="auto"
            p="lg"
            justify="center"
            >
            FIX HEADER

          </Stack>
      </AppShell.Header>

      <AppShell.Main>
          <Stack
            w={{ base: "100%", md: "40%", lg: "30%" }}
            mx="auto"
            py="xl"
            align="center"
            justify="center"
            h={'calc(100dvh - 145px)'}
            bg={'#f3f3f3'}
          >
            
            {children}
    
          </Stack>
      </AppShell.Main>

      <AppShell.Footer withBorder={false} bg="transparent">
        <Stack
          w={{ base: "100%", md: "40%", lg: "30%" }}
          mx="auto"
        >
          <Bottom_Nav_Component />
        </Stack>
      </AppShell.Footer>
    </AppShell>
  );
}
