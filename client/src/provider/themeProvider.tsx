"use client";
import { ThemeProvider } from "next-themes";
import React from "react";

interface ThemeProps {
  children: React.ReactNode;
}

export const Provider: React.FC<ThemeProps> = ({ children }) => {
  return <ThemeProvider>{children}</ThemeProvider>;
};
