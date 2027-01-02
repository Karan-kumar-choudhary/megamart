import apple from "../assets/imges/image 9.png"
import samsung from "../assets/imges/samsung-c3.png"
import cosmatic from "../assets/imges/cosmatic.jpg"
import cosmatic2 from "../assets/imges/cosmatices.jpg"
import wachine from "../assets/imges/wachine.jpg"
import head from "../assets/imges/headphones.jpg"
import sofe from "../assets/imges/sofaaa.jpg"
import chaier from "../assets/imges/chaier.jpg"
import watch from "../assets/imges/samrt watch.jpg"
import analog from "../assets/imges/analog watch.jpg"
import plant from "../assets/imges/decor plant.jpg"
import clock from "../assets/imges/clock.jpg"
import neckless from "../assets/imges/designer nackless.jpg"
import bag from "../assets/imges/handbag.jpg"




const allProducts = [

  // MOBILE PRODUCTS

  {
    id: "iphone-16",
    category: "mobile",
    brand: "Apple",
    name: "Apple iPhone 16",
    image: apple,
    price: 69999,
    oldPrice: 79900,
    rating: 4.7,
    reviews: 1250,
    description: "Apple iPhone with advanced camera and powerful performance.",
    specifications: [
      "8 GB RAM",
      "128 GB Storage",
      "6.1 inch Display",
      "Advanced Camera"
    ]
  },

  {
    id: "samsung-s25",
    category: "mobile",
    brand: "Samsung",
    name: "Samsung Galaxy S25",
    image: samsung,
    price: 74999,
    oldPrice: 84999,
    rating: 4.6,
    reviews: 950,
    description: "Samsung smartphone with premium design and performance.",
    specifications: [
      "12 GB RAM",
      "256 GB Storage",
      "6.2 inch Display",
      "Advanced Camera"
    ]
  },

  // COSMETICS PRODUCTS

  {
    id: "face-wash",
    category: "cosmetics",
    brand: "Nivea",
    name: "Refreshing Face Wash",
    image: cosmatic,
    price: 249,
    oldPrice: 299,
    rating: 4.4,
    reviews: 320,
    description: "Refreshing face wash for daily skincare.",
    specifications: [
      "100 ml",
      "Daily Use",
      "Skin Cleansing"
    ]
  },

  {
    id: "moisturizer",
    category: "cosmetics",
    brand: "Nivea",
    name: "Daily Moisturizing Cream",
    image: cosmatic2,
    price: 349,
    oldPrice: 399,
    rating: 4.5,
    reviews: 410,
    description: "Moisturizing cream for everyday skincare.",
    specifications: [
      "200 ml",
      "Skin Moisturizing",
      "Daily Use"
    ]
  },

  // ELECTRONICS PRODUCTS

  {
    id: "washing-machine",
    category: "electronics",
    brand: "LG",
    name: "LG Washing Machine",
    image: wachine,
    price: 18999,
    oldPrice: 22999,
    rating: 4.5,
    reviews: 500,
    description: "Automatic washing machine for home use.",
    specifications: [
      "7 KG Capacity",
      "Fully Automatic",
      "Energy Efficient"
    ]
  },

  {
    id: "headphones",
    category: "electronics",
    brand: "Sony",
    name: "Wireless Headphones",
    image: head,
    price: 2999,
    oldPrice: 3999,
    rating: 4.3,
    reviews: 280,
    description: "Wireless headphones with comfortable design.",
    specifications: [
      "Wireless Connectivity",
      "Bluetooth",
      "Rechargeable Battery"
    ]
  },

  // FURNITURE PRODUCTS

  {
    id: "sofa",
    category: "furniture",
    brand: "HomeStyle",
    name: "Modern 3 Seater Sofa",
    image: sofe,
    price: 24999,
    oldPrice: 29999,
    rating: 4.6,
    reviews: 180,
    description: "Comfortable modern sofa for your living room.",
    specifications: [
      "3 Seater",
      "Premium Fabric",
      "Modern Design"
    ]
  },

  {
    id: "chair",
    category: "furniture",
    brand: "HomeStyle",
    name: "Modern Accent Chair",
    image: chaier,
    price: 5999,
    oldPrice: 7999,
    rating: 4.2,
    reviews: 90,
    description: "Stylish accent chair for home interiors.",
    specifications: [
      "Comfortable Seating",
      "Premium Finish",
      "Wooden Legs"
    ]
  },

  // WATCHES PRODUCTS

  {
    id: "smart-watch",
    category: "watches",
    brand: "Noise",
    name: "Smart Fitness Watch",
    image: watch,
    price: 1999,
    oldPrice: 2999,
    rating: 4.3,
    reviews: 650,
    description: "Smart watch with fitness tracking features.",
    specifications: [
      "Touch Display",
      "Fitness Tracking",
      "Bluetooth"
    ]
  },

  {
    id: "analog-watch",
    category: "watches",
    brand: "Fossil",
    name: "Classic Analog Watch",
    image: analog,
    price: 4999,
    oldPrice: 5999,
    rating: 4.5,
    reviews: 200,
    description: "Classic analog watch with premium styling.",
    specifications: [
      "Analog Display",
      "Premium Strap",
      "Water Resistant"
    ]
  },

  // DECOR PRODUCTS

  {
    id: "indoor-plant",
    category: "decor",
    brand: "GreenHome",
    name: "Indoor Decorative Plant",
    image: plant,
    price: 499,
    oldPrice: 699,
    rating: 4.4,
    reviews: 150,
    description: "Decorative indoor plant for your home.",
    specifications: [
      "Indoor Decoration",
      "Easy Maintenance",
      "Home Decor"
    ]
  },

  {
    id: "wall-clock",
    category: "decor",
    brand: "HomeDecor",
    name: "Modern Wall Clock",
    image: clock,
    price: 899,
    oldPrice: 1199,
    rating: 4.2,
    reviews: 120,
    description: "Modern wall clock for home decoration.",
    specifications: [
      "Wall Mounted",
      "Modern Design",
      "Silent Movement"
    ]
  },

  // ACCESSORIES PRODUCTS

  {
    id: "necklace",
    category: "accessories",
    brand: "FashionStyle",
    name: "Designer Necklace",
    image: neckless,
    price: 799,
    oldPrice: 999,
    rating: 4.3,
    reviews: 180,
    description: "Elegant necklace for everyday styling.",
    specifications: [
      "Fashion Jewellery",
      "Premium Finish",
      "Lightweight"
    ]
  },

  {
    id: "handbag",
    category: "accessories",
    brand: "FashionStyle",
    name: "Women's Fashion Handbag",
    image: bag,
    price: 1499,
    oldPrice: 1999,
    rating: 4.5,
    reviews: 250,
    description: "Stylish handbag for everyday use.",
    specifications: [
      "Premium Material",
      "Multiple Compartments",
      "Everyday Use"
    ]
  }

];

export default allProducts;