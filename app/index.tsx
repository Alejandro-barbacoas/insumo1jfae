import { Text, View } from "react-native";
import { z } from "zod";
import { Redirect } from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-base">Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
  return <Redirect href="/LoginScreen" />;
}
