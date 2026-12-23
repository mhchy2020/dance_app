import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import AuthProvider from "@/context/authContext";
import Loader from "@/components/Loader";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";

export default function RootLayout() {
  const [loaded] = useFonts({
    gantariThin: require("../assets/fonts/Gantari-Thin.ttf"),
    gantariRegular: require("../assets/fonts/Gantari-Regular.ttf"),
    gantariSemiBold: require("../assets/fonts/Gantari-SemiBold.ttf"),
    gantariBold: require("../assets/fonts/Gantari-Bold.ttf"),
    gantariItalic: require("../assets/fonts/Gantari-Italic.ttf"),
    gantariExtraBold: require("../assets/fonts/Gantari-ExtraBold.ttf"),
  });
  if (!loaded) {
    return <Loader />;
  }
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#fff" },
          }}
        />
        <StatusBar style="auto" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
