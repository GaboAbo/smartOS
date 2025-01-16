import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabLayout() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ title: "Inicio" }} />
        <Stack.Screen name="orders" options={{ title: "Ordenes" }} />
        <Stack.Screen name="maintenance/[id]" options={{ title: "Orden" }} />
        <Stack.Screen name="order/[id]" options={{ title: "Protocolo" }} />
      </Stack>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "auto",
    height: "100%",
    flexDirection: "column",
    justifyContent: "center",
    padding: 10,
  },
});
