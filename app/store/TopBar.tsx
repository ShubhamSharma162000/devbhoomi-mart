"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import { styled, alpha, useTheme } from "@mui/material/styles";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useMediaQuery } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.black, 0.1),
  },
  width: "100%",
  maxWidth: 400,
  borderRadius: 14,
}));

const SearchInput = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  padding: theme.spacing(1.2, 2),
}));

export default function TopBar({ onMenuClick }: any) {
  const theme = useTheme();
  const router = useRouter();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true });

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Toolbar
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          gap: 1,
          py: 1,
        }}
      >
        {/* Top row: Logo + Menu Icon + Right Icons */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Left Side */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton onClick={onMenuClick}>
                <MenuIcon />
              </IconButton>
            )}

            <Typography
              variant="h6"
              sx={{ fontWeight: 700, cursor: "pointer", color: "primary.main" }}
            >
              Devbhoomi Mart
            </Typography>
          </Box>

          {!isMobile && (
            <>
              {/* LAPTOP CATEGORY + SEARCH */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: 5,
                  width: "100%",
                  justifyContent: "center",
                  mt: 1,
                }}
              >
                {/* Category Items */}
                <Box sx={{ display: "flex", gap: 3 }}>
                  {[
                    "Profile",
                    "Wishlist",
                    "Men",
                    "Women",
                    "Kids",
                    "Beauty",
                  ].map((item) => (
                    <Typography
                      key={item}
                      variant="subtitle2"
                      sx={{ fontWeight: 600, cursor: "pointer" }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>

                {/* Search Bar */}
                <Box sx={{ width: "100%", maxWidth: 400 }}>
                  <Search>
                    <SearchInput placeholder="Search products..." />
                  </Search>
                </Box>
              </Box>
            </>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box
              sx={{ textAlign: "center", cursor: "pointer" }}
              onClick={() => router.push("/user-profile")}
            >
              <PersonOutlineIcon />
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 600 }}
              >
                Profile
              </Typography>
            </Box>

            <Box sx={{ textAlign: "center", cursor: "pointer" }}>
              <FavoriteBorderIcon />
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 600 }}
              >
                Wishlist
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center", cursor: "pointer" }}>
              <Badge
                badgeContent={2}
                color="primary"
                sx={{
                  "& .MuiBadge-badge": {
                    padding: "0 4px",
                    minWidth: "16px",
                    height: "16px",
                    fontSize: "0.65rem",
                  },
                }}
              >
                <ShoppingCartIcon />
              </Badge>
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 600 }}
              >
                Cart
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* MOBILE CATEGORY MENU — horizontal scroll like Myntra */}
        {isMobile && (
          <>
            <Box
              sx={{
                display: "flex",
                overflowX: "auto",
                whiteSpace: "nowrap",
                gap: 3,
                px: 1,
                pt: 4,
                pb: 2,
                width: "80%",
                maxWidth: "80%",
                boxSizing: "border-box",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {["Profile", "Wishlist", "Men", "Women", "Kids", "Beauty"].map(
                (item) => (
                  <Typography
                    key={item}
                    variant="subtitle2"
                    sx={{ fontWeight: 600, cursor: "pointer" }}
                  >
                    {item}
                  </Typography>
                )
              )}
            </Box>

            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "flex-start",
              }}
            >
              <Search>
                <SearchInput placeholder="Search products..." />
              </Search>
            </Box>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
