"use client";

import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Box,
  Rating,
  Chip,
} from "@mui/material";

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: "New" | "Sale" | "Hot";
  onAddToCart: () => void;
  onBuyNow: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  description,
  price,
  oldPrice,
  image,
  rating,
  reviews,
  badge,
  onAddToCart,
  onBuyNow,
}) => {
  return (
    <Card
      sx={{
        maxWidth: 300,
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6,
        },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt={name}
          sx={{ objectFit: "cover" }}
        />
        {badge && (
          <Chip
            label={badge}
            size="small"
            sx={{ position: "absolute", top: 10, left: 10 }}
          />
        )}
      </Box>

      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {name}
        </Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>
          {description}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating value={rating} precision={0.5} readOnly size="small" />
          <Typography variant="caption" sx={{ ml: 0.5 }}>
            ({reviews})
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6">₹{price}</Typography>
          {oldPrice && (
            <Typography variant="body2" sx={{ textDecoration: "line-through" }}>
              ₹{oldPrice}
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
        <Button variant="contained" size="small" onClick={onAddToCart}>
          Add to Cart
        </Button>
        <Button variant="outlined" size="small" onClick={onBuyNow}>
          Buy Now
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
