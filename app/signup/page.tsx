"use client";
import React from "react";
import Head from "next/head";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Select,
  MenuItem,
  FormControl,
  Stack,
  Link,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [country, setCountry] = React.useState("+91");
  const [phone, setPhone] = React.useState("");

  return (
    <>
      <Box
        sx={(theme) => ({
          width: "100%",
          position: "fixed",
          top: 0,
          left: 2,
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        })}
      >
        <img
          src={"/mnt/data/Screenshot 2025-11-22 at 1.52.25 AM.png"}
          alt="logo"
          style={{ width: 42, height: 42 }}
        />
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, cursor: "pointer" }}
        >
          Need help?
        </Typography>
      </Box>

      <Head>
        <title>Sign in to StoreWings</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>

      <Box
        sx={(theme) => ({
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: theme.palette.secondary.main,
          p: 3,
        })}
      >
        <Card
          elevation={6}
          sx={{
            width: { xs: "95%", sm: 520 },
            borderRadius: 3,
            py: 6,
            px: 4,
          }}
        >
          <CardContent sx={{ px: 0 }}>
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <img
                src={"/mnt/data/Screenshot 2025-11-22 at 1.52.25\u202FAM.png"}
                alt="StoreWings logo"
                style={{ width: 96, height: 96, objectFit: "contain" }}
              />
            </Box>

            <Typography
              variant="h5"
              component="h1"
              align="center"
              sx={{ fontWeight: 700, mb: 1 }}
            >
              Sign Up to DevBhoomi
            </Typography>

            <Typography
              variant="body2"
              align="center"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              Please enter your mobile no.
            </Typography>

            <Box component="form" onSubmit={(e) => e.preventDefault()}>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <TextField
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          size="small"
                          sx={{ maxWidth: 72 }}
                          variant="standard"
                        >
                          <MenuItem value={"+91"}> +91</MenuItem>
                          <MenuItem value={"+1"}>+11</MenuItem>
                          <MenuItem value={"+44"}>+44</MenuItem>
                        </Select>
                      </InputAdornment>
                    ),
                  }}
                />
              </FormControl>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  py: 1.6,
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                Send OTP
              </Button>

              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                sx={{ mt: 2 }}
              >
                <Link
                  href="#"
                  underline="none"
                  sx={{ color: "text.primary" }}
                  onClick={() => router.back()}
                >
                  &lt; Back
                </Link>
              </Stack>

              <Typography
                variant="body2"
                color="text.secondary"
                align="left"
                sx={{ mt: 3 }}
              >
                By signing Up, you agree to the{" "}
                <Link href="#">Terms and Conditions</Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
