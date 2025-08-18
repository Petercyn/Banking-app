import { View } from "react-native";
import { AppText } from "./AppText";

export function StatsCard() {
  return (
    <View className="mx-4 mb-6">
      <AppText size="large" bold className="mb-4">
        This Month
      </AppText>
      <View className="flex-row gap-3 space-x-3">
        <View className="flex-1 bg-white p-4 rounded-xl border border-gray-200">
          <AppText size="small" color="secondary" className="mb-1">
            Income
          </AppText>
          <AppText size="large" bold className="text-green-600">
            $4,250.00
          </AppText>
        </View>
        <View className="flex-1 bg-white p-4 rounded-xl border border-gray-200">
          <AppText size="small" color="secondary" className="mb-1">
            Spending
          </AppText>
          <AppText size="large" bold className="text-red-600">
            $1,890.50
          </AppText>
        </View>
      </View>
    </View>
  );
}
