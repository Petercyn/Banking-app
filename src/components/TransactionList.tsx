import { View, ScrollView } from "react-native";
import { AppText } from "./AppText";
import { TransactionItem } from "./TransactionItem";
import { useBanking } from "../context/BankingContext";

export function TransactionList() {
  const { transactions } = useBanking();

  return (
    <View className="flex-1">
      <View className="px-4 mb-4">
        <AppText size="large" bold>
          Recent Transactions
        </AppText>
      </View>

      <ScrollView className="flex-1 bg-gray-50">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} {...transaction} />
        ))}
      </ScrollView>
    </View>
  );
}
