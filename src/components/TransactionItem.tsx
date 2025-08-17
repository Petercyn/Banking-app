import { View } from "react-native";
import { AppText } from "./AppText";

type TransactionItemProps = {
  id: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
  date: string;
  category: string;
};

export function TransactionItem({
  description,
  amount,
  type,
  date,
  category,
}: TransactionItemProps) {
  const isCredit = type === "credit";

  return (
    <View className="flex-row items-center p-4 bg-white border-b border-gray-100">
      <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
        <AppText size="small" bold>
          {category.charAt(0).toUpperCase()}
        </AppText>
      </View>

      <View className="flex-1">
        <AppText size="medium" bold>
          {description}
        </AppText>
        <AppText size="small" color="secondary">
          {date}
        </AppText>
      </View>

      <View className="items-end">
        <AppText
          size="medium"
          bold
          className={isCredit ? "text-green-600" : "text-red-600"}
        >
          {isCredit ? "+" : "-"}${Math.abs(amount).toFixed(2)}
        </AppText>
        <AppText size="small" color="tertiary">
          {category}
        </AppText>
      </View>
    </View>
  );
}
