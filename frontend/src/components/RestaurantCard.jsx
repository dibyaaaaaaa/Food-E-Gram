import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";

const restaurants = [
  {
    name: "Strutte",
    description: "Tasty Italian pasta and pizza.",
    image: "/img1.png", // from public/img1.png
  },
  {
    name: "Food Hub",
    description: "Delicious Indian and Chinese fusion.",
    image: "/img2.png",
  },
  {
    name: "Spice Villa",
    description: "Authentic Indian curries and naan.",
    image: "/img3.png",
  },
  {
    name: "Burger King",
    description: "Juicy burgers with crispy fries.",
    image: "/img4.png",
  },
  {
    name: "Sushi World",
    description: "Fresh sushi rolls and sashimi.",
    image: "/img5.png",
  },
  {
    name: "Green Bowl",
    description: "Healthy salads and smoothies.",
    image: "/img6.png",
  },
];

export default function Home() {
  return (
    <div className="px-10 py-10 p-3">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {restaurants.map((restaurant, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-black">{restaurant.name}</h2>
            <p className="text-gray-600">{restaurant.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  
  );
}
