import { View } from "react-native";
import RainbowBingoPage from "./components/welcome";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }} 
    >
      <RainbowBingoPage />
    </View>
  );
}
