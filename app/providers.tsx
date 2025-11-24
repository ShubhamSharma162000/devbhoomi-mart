"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import storeTheme from "./theme/storeTheme";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={storeTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
