// src/data/rooms.js
import img1 from "../assets/img3.jpeg";
import img2 from "../assets/img4.jpeg";
import img3 from "../assets/img6.jpeg";

const rooms = [
  {
    name: "Deluxe Room",
    type: "Luxury Stay",
    description: "Spacious room with king-size bed, modern amenities, and stunning views.",
    price: 3500,
    slug: "deluxe-room",
    images: [img1, img2, img3] // ✅ Add multiple images per room
  },
  {
    name: "Executive Suite",
    type: "Premium Luxury",
    description: "Top-tier suite with lounge area, balcony, and exclusive services.",
    price: 5500,
    slug: "executive-suite",
    images: [img1, img2, img3]
  }
];

export default rooms;
