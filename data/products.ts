import { ImageSourcePropType } from "react-native";

export interface Product {
  id: string;
  name: string;
  price: string;
  image: ImageSourcePropType;
}

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 17 Pro Max",
    price: "$5.500.000",
    image: require("../assets/images/iphone17ProMax.jpeg"),
  },
  {
    id: "2",
    name: "Samsung S25",
    price: "$4.800.000",
    image: require("../assets/images/samsungs25.jpeg"),
  },
  {
    id: "3",
    name: "MacBook Air",
    price: "$6.800.000",
    image: require("../assets/images/macbookAir.jpeg"),
  },
  {
    id: "4",
    name: "iPad Air",
    price: "$3.200.000",
    image: require("../assets/images/IpadAir.jpeg"),
  },
  {
    id: "5",
    name: "Apple Watch",
    price: "$2.100.000",
    image: require("../assets/images/Applewatch.jpeg"),
  },
  {
    id: "6",
    name: "AirPods Pro",
    price: "$1.200.000",
    image: require("../assets/images/Airpodspro.jpeg"),
  },
  {
    id: "7",
    name: "Monitor LG",
    price: "$1.600.000",
    image: require("../assets/images/Monitorlg.jpeg"),
  },
  {
    id: "8",
    name: "Teclado Logitech",
    price: "$320.000",
    image: require("../assets/images/TecladoLogitech.jpeg"),  
  },
];