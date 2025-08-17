import { View } from "react-native";
import { AppText } from "./AppText";
import { useBanking } from "../context/BankingContext";

export function BalanceCard() {
  const { balance } = useBanking();

  return (
    <View className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 mx-4 my-4">
      <AppText size="small" color="primary" className="text-blue-100 mb-2">
        Current Balance
      </AppText>
      <AppText size="heading" bold className="text-white mb-2">
        $
        {balance.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </AppText>
      <AppText size="small" color="primary" className="text-blue-100">
        Account: ****1234
      </AppText>
    </View>
  );
}
