
import phone1 from '../assets/imges/redmi.png'
import phone2 from '../assets/imges/samsung-a2.png'
import phone3 from '../assets/imges/samsung-a4.png'
import phone4 from '../assets/imges/samsung-c3.png'
import phone5 from '../assets/imges/m33.png'


const phones = [

  {
    id: 1,
    image: phone1,
    images: [phone1],
    name: "Galaxy S22 Ultra",
    brand: "Samsung",
    price: 32999,
    oldPrice: 74999,
    saving: 42000,
    discount: "56% OFF",

    rating: 4.5,
    totalReviews: 125,
    stock: 10,

    description:
      "Samsung Galaxy S22 Ultra offers a premium smartphone experience with an elegant design and powerful performance.",

    specifications: {
      Display: "6.8 inch AMOLED",
      Processor: "Snapdragon Processor",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "108 MP",
      Battery: "5000 mAh",
      OperatingSystem: "Android",
      Network: "5G"
    },

    reviews: [
      {
        id: 1,
        name: "Rahul Sharma",
        rating: 5,
        comment: "Excellent phone with great camera quality."
      },
      {
        id: 2,
        name: "Amit Kumar",
        rating: 4,
        comment: "Good performance and premium design."
      }
    ]
  },


  {
    id: 2,
    image: phone2,
    images: [phone2],
    name: "Galaxy M13 (4GB | 64 GB)",
    brand: "Samsung",
    price: 10499,
    oldPrice: 14999,
    saving: 4500,
    discount: "30% OFF",

    rating: 4.2,
    totalReviews: 98,
    stock: 15,

    description:
      "Samsung Galaxy M13 is a budget-friendly smartphone suitable for everyday use.",

    specifications: {
      Display: "6.6 inch LCD",
      Processor: "Exynos Processor",
      RAM: "4 GB",
      Storage: "64 GB",
      Camera: "50 MP",
      Battery: "6000 mAh",
      OperatingSystem: "Android",
      Network: "4G"
    },

    reviews: [
      {
        id: 1,
        name: "Vikas",
        rating: 5,
        comment: "Value for money phone."
      },
      {
        id: 2,
        name: "Rohit",
        rating: 4,
        comment: "Good battery backup."
      }
    ]
  },


  {
    id: 3,
    image: phone3,
    images: [phone3],
    name: "Galaxy M33 (4GB | 64 GB)",
    brand: "Samsung",
    price: 16999,
    oldPrice: 24999,
    saving: 8000,
    discount: "32% OFF",

    rating: 4.4,
    totalReviews: 110,
    stock: 12,

    description:
      "Samsung Galaxy M33 provides a smooth smartphone experience with powerful everyday performance.",

    specifications: {
      Display: "6.6 inch LCD",
      Processor: "Exynos 1280",
      RAM: "4 GB",
      Storage: "64 GB",
      Camera: "50 MP",
      Battery: "6000 mAh",
      OperatingSystem: "Android",
      Network: "5G"
    },

    reviews: [
      {
        id: 1,
        name: "Ankit",
        rating: 5,
        comment: "Very smooth performance."
      },
      {
        id: 2,
        name: "Mohit",
        rating: 4,
        comment: "Nice display and battery."
      }
    ]
  },


  {
    id: 4,
    image: phone4,
    images: [phone4],
    name: "Galaxy M53 (4GB | 64 GB)",
    brand: "Samsung",
    price: 31999,
    oldPrice: 40999,
    saving: 9000,
    discount: "22% OFF",

    rating: 4.3,
    totalReviews: 85,
    stock: 8,

    description:
      "Samsung Galaxy M53 is a stylish smartphone designed for entertainment and everyday performance.",

    specifications: {
      Display: "6.7 inch Super AMOLED",
      Processor: "Dimensity 900",
      RAM: "4 GB",
      Storage: "64 GB",
      Camera: "108 MP",
      Battery: "5000 mAh",
      OperatingSystem: "Android",
      Network: "5G"
    },

    reviews: [
      {
        id: 1,
        name: "Karan",
        rating: 5,
        comment: "Camera quality is impressive."
      },
      {
        id: 2,
        name: "Deepak",
        rating: 4,
        comment: "Good looking smartphone."
      }
    ]
  },


  {
    id: 5,
    image: phone5,
    images: [phone5],
    name: "Galaxy S22 Ultra",
    brand: "Samsung",
    price: 67999,
    oldPrice: 85999,
    saving: 18000,
    discount: "21% OFF",

    rating: 4.7,
    totalReviews: 150,
    stock: 6,

    description:
      "Samsung Galaxy S22 Ultra is a premium smartphone with advanced features and a stylish design.",

    specifications: {
      Display: "6.8 inch AMOLED",
      Processor: "Snapdragon Processor",
      RAM: "12 GB",
      Storage: "256 GB",
      Camera: "108 MP",
      Battery: "5000 mAh",
      OperatingSystem: "Android",
      Network: "5G"
    },

    reviews: [
      {
        id: 1,
        name: "Akash",
        rating: 5,
        comment: "Premium phone with excellent features."
      },
      {
        id: 2,
        name: "Sahil",
        rating: 5,
        comment: "Amazing camera and display."
      }
    ]
  }

];

export default phones;
