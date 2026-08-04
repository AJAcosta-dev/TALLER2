import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";

interface ProductCardProps {
  name: string;
  price: string;
  image: ImageSourcePropType;
  likes: number;
  onLike: () => void;
}

export default function ProductCard({
  name,
  price,
  image,
  likes,
  onLike,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={image}
        style={styles.image}
      />

      <Text style={styles.name}>
        {name}
      </Text>

      <Text style={styles.price}>
        {price}
      </Text>

      <Text style={styles.likes}>
        Likes: {likes}
      </Text>

      <Pressable
        style={styles.button}
        onPress={onLike}
      >
        <Text style={styles.buttonText}>
          Me gusta
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 20,
    borderRadius: 15,
  
    alignItems: "center",
  
    // Android
    elevation: 5,
  
    // iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  image: {
    width: 200,
    height: 200,
    backgroundColor: "red",
  },
  
  name:{
    fontSize:20,
    fontWeight:"bold",
    marginTop:10
  },

  price:{
    color:"gray",
    marginBottom:10
  },

  likes:{
    fontSize:16
  },

  button:{
    backgroundColor:"royalblue",
    marginTop:10,
    padding:10,
    borderRadius:8
  },

  buttonText:{
    color:"white",
    fontWeight:"bold"
  }

});