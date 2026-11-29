import { COLORS } from "@/constants/color";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Dispatch, SetStateAction } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type props = {
  pickedImagesUri: string[];
  setPickedImagesUri: Dispatch<SetStateAction<string[]>>;
};

export default function ImageScrollView({
  pickedImagesUri,
  setPickedImagesUri,
}: props) {
  const handleDeleteImage = (uri: string) => {
    setPickedImagesUri((prev) => prev.filter((img) => img !== uri));
  };

  return (
    <ScrollView
      horizontal
      contentContainerStyle={{
        gap: 10,
        padding: 10,
      }}
    >
      {pickedImagesUri.map((img) => (
        <View key={img}>
          <Image source={{ uri: img }} style={styles.image} />

          <Pressable
            style={styles.close}
            onPress={() => handleDeleteImage(img)}
          >
            <View style={styles.buttonContainer}>
              <Ionicons name="close" color={"#fff"} size={24} />
            </View>
          </Pressable>

          {pickedImagesUri[0] === img && (
            <View
              style={{
                position: "absolute",
                top: 110,
                left: 10,
                padding: 5,
                backgroundColor: COLORS.primary,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: "#fff", fontFamily: "gantariBold" }}>
                COVER
              </Text>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    height: 150,
    width: 150,
    borderRadius: 10,
  },
  buttonContainer: {
    padding: 10,
    backgroundColor: "#000000d2",
    borderRadius: 30,
  },
  close: {
    position: "absolute",
    top: 5,
    left: 100,
  },
});
