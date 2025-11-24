"use client";
import { Drawer, Box, Typography, Divider, Button } from "@mui/material";
import Link from "next/link";

export default function Sidebar({ open, onClose }: any) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="left"
      PaperProps={{
        sx: {
          backgroundColor: "#055849ff",
          width: 260,
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 2,
            p: 1,
          }}
        >
          <Box
            component="img"
            src="/default-user.png"
            alt="Profile"
            sx={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid rgba(255,255,255,0.4)",
            }}
          />

          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
              Shubham
            </Typography>

            <Typography sx={{ fontSize: "0.85rem", opacity: 0.8 }}>
              +91 98765 43210
            </Typography>

            <Typography sx={{ fontSize: "0.8rem", opacity: 0.8 }}>
              shubham@gmail.com
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

        {/* MENU SECTION */}
        <Box sx={{ display: "flex", flexDirection: "column", mt: 2 }}>
          {[
            { label: "Home", href: "/store" },
            { label: "Men", href: "/store/men" },
            { label: "Women", href: "/store/women" },
            { label: "Kids", href: "/store/kids" },
            { label: "Beauty", href: "/store/beauty" },
            { label: "Wishlist", href: "/store/wishlist" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ textDecoration: "none" }}
            >
              <Typography
                onClick={onClose}
                sx={{
                  fontSize: "1rem",
                  fontWeight: 600,
                  px: 1.5,
                  py: 1,
                  borderRadius: 1.5,
                  color: "white",
                  cursor: "pointer",
                  transition: "0.25s",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.15)",
                    transform: "translateX(6px)",
                  },
                }}
              >
                {item.label}
              </Typography>
            </Link>
          ))}
        </Box>
      </Box>

      {/* BOTTOM SECTION → LOGIN + SIGNUP */}
      <Box sx={{ p: 2 }}>
        <Link href="/login" style={{ textDecoration: "none" }}>
          <Button
            fullWidth
            variant="outlined"
            sx={{
              color: "white",
              borderColor: "rgba(255,255,255,0.5)",
              mb: 1.5,
              fontWeight: 600,
              textTransform: "none",
              borderRadius: 2,
              "&:hover": {
                borderColor: "white",
                backgroundColor: "rgba(255,255,255,0.15)",
              },
            }}
          >
            Login
          </Button>
        </Link>

        <Link href="/signup" style={{ textDecoration: "none" }}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: "white",
              color: "#055849ff",
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.9)",
              },
            }}
          >
            Signup
          </Button>
        </Link>
      </Box>
    </Drawer>
  );
}
