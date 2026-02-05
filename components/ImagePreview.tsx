import { Image, StyleSheet, View } from "react-native";

interface ImagePreviewProps {
  uri: string;
}

export default function ImagePreview({ uri }: ImagePreviewProps) {
  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 12,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
});
