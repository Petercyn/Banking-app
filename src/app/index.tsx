import { View, ScrollView } from "react-native";
import { useState } from "react";
import { Header } from "@/components/Header";
import { BalanceCard } from "@/components/BalanceCard";
import { QuickActions } from "@/components/QuickActions";
import { StatsCard } from "@/components/StatsCard";
import { TransactionList } from "@/components/TransactionList";
import { TransferModal } from "@/components/TransferModal";
import { useBanking } from "@/context/BankingContext";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function IndexScreen() {
  const [isTransferModalVisible, setIsTransferModalVisible] = useState(false);
  const { addTransaction, updateBalance } = useBanking();

  const handleTransferPress = () => {
    setIsTransferModalVisible(true);
  };

  const handleTransfer = (
    amount: number,
    recipientAccount: string,
    description: string
  ) => {
    // Add the transfer transaction
    addTransaction({
      description: `Transfer to ${recipientAccount}`,
      amount: amount,
      type: "debit",
      category: "Transfer",
    });

    // Update the balance
    updateBalance(amount);

    console.log(`Transfer: $${amount} to ${recipientAccount} - ${description}`);
  };

  const handleCloseTransferModal = () => {
    setIsTransferModalVisible(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="auto" />
      <Header />
      <ScrollView className="flex-1">
        <BalanceCard />
        <QuickActions onTransferPress={handleTransferPress} />
        <StatsCard />
        <TransactionList />
      </ScrollView>

      <TransferModal
        visible={isTransferModalVisible}
        onClose={handleCloseTransferModal}
        onTransfer={handleTransfer}
      />
    </SafeAreaView>
  );
}
