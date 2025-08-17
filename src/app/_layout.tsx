import { Stack } from "expo-router";
import "../../global.css";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { BankingProvider } from "@/context/BankingContext";

export default function RootLayout() {
  return (
    <BankingProvider>
      <React.Fragment>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }} />
      </React.Fragment>
    </BankingProvider>
  );
}
