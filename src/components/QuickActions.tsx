import { View } from "react-native";
import { Button } from "./Button";
import { AppText } from "./AppText";

type QuickActionsProps = {
  onTransferPress: () => void;
};

export function QuickActions({ onTransferPress }: QuickActionsProps) {
  return (
    <View className="px-4 mb-6">
      <AppText size="large" bold className="mb-4">
        Quick Actions
      </AppText>
      <View className="flex-row gap-3 space-x-3">
        <View className="flex-1">
          <Button title="Transfer" theme="primary" onPress={onTransferPress} />
        </View>
        <View className="flex-1">
          <Button
            title="Bills"
            theme="secondary"
            onPress={() => console.log("Pay Bills pressed")}
          />
        </View>
        <View className="flex-1">
          <Button
            title="Deposit"
            theme="secondary"
            onPress={() => console.log("Deposit pressed")}
          />
        </View>
      </View>
    </View>
  );
}
