import { View } from "react-native";
import { AppText } from "./AppText";

export function Header() {
  return (
    <View className="flex-row items-center justify-between p-4 bg-white border-b border-gray-200">
      <View>
        <AppText size="heading" bold>
          MyBank
        </AppText>
        <AppText size="small" color="secondary">
          Welcome back Cynthia!
        </AppText>
      </View>
      <View className="w-10 h-10 bg-blue-500 rounded-full items-center justify-center">
        <AppText size="small" color="primary" className="text-white">
          CP
        </AppText>
      </View>
    </View>
  );
}
