"use client";
import React from 'react';
import { MantineProvider } from '@mantine/core';

export default function App_Provider({ children }) {
  return (
    <MantineProvider defaultColorScheme="light">
      {children}
    </MantineProvider>
  );
}