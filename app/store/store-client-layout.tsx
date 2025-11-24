"use client";

import { useState } from "react";
import TopBar from "./TopBar";
import Sidebar from "./sidebar";

export default function StoreClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <TopBar onMenuClick={() => setOpenSidebar(true)} />
      <Sidebar open={openSidebar} onClose={() => setOpenSidebar(false)} />
      {children}
    </>
  );
}
