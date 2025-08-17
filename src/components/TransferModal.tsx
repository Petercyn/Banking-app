import React, { useState } from "react";
import { View, Modal, Pressable, TextInput, Alert } from "react-native";
import { AppText } from "./AppText";
import { Button } from "./Button";
import { useBanking } from "../context/BankingContext";
import { cn } from "../utils/cn";

type TransferModalProps = {
  visible: boolean;
  onClose: () => void;
  onTransfer: (
    amount: number,
    recipientAccount: string,
    description: string
  ) => void;
};

export function TransferModal({
  visible,
  onClose,
  onTransfer,
}: TransferModalProps) {
  const [amount, setAmount] = useState("");
  const [recipientAccount, setRecipientAccount] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [transferDetails, setTransferDetails] = useState<{
    amount: number;
    recipientAccount: string;
    description: string;
  } | null>(null);
  const { balance } = useBanking();

  const validateAccountNumber = (accountNumber: string): boolean => {
    // Account number should be 8-12 digits
    const accountRegex = /^\d{8,12}$/;
    return accountRegex.test(accountNumber);
  };

  const handleTransfer = async () => {
    if (!amount || !recipientAccount) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    if (!validateAccountNumber(recipientAccount)) {
      Alert.alert("Error", "Please enter a valid account number (8-12 digits)");
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }

    if (numAmount > balance) {
      // Dynamic balance from context
      Alert.alert("Error", "Insufficient funds");
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      onTransfer(numAmount, recipientAccount, description);

      // Set transfer details for success modal
      setTransferDetails({
        amount: numAmount,
        recipientAccount,
        description,
      });

      // Show success modal
      setShowSuccessModal(true);

      // Reset form
      setAmount("");
      setRecipientAccount("");
      setDescription("");
    } catch (error) {
      Alert.alert("Error", "Transfer failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setAmount("");
      setRecipientAccount("");
      setDescription("");
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View className="flex-1 bg-black bg-opacity-50 justify-end">
        <View className="bg-white rounded-t-3xl p-6">
          <View className="flex-row items-center justify-between mb-6">
            <AppText size="heading" bold>
              Transfer Money
            </AppText>
            <Pressable onPress={handleClose} disabled={isLoading}>
              <View className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
                <AppText size="small" bold>
                  ×
                </AppText>
              </View>
            </Pressable>
          </View>

          <View className="mb-4">
            <AppText size="medium" bold className="mb-2">
              Amount
            </AppText>
            <TextInput
              className={cn(
                "border rounded-lg p-3 text-lg",
                amount && parseFloat(amount) > balance
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300"
              )}
              placeholder="₦0.00"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              editable={!isLoading}
            />
            {amount && parseFloat(amount) > balance && (
              <AppText
                size="small"
                color="tertiary"
                className="mt-1 text-red-500"
              >
                Insufficient funds
              </AppText>
            )}
          </View>

          <View className="mb-4">
            <AppText size="medium" bold className="mb-2">
              Recipient Account
            </AppText>
            <TextInput
              className={cn(
                "border rounded-lg p-3 text-lg",
                recipientAccount && !validateAccountNumber(recipientAccount)
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300"
              )}
              placeholder="Enter account number"
              value={recipientAccount}
              onChangeText={setRecipientAccount}
              editable={!isLoading}
            />
            {recipientAccount && !validateAccountNumber(recipientAccount) && (
              <AppText
                size="small"
                color="tertiary"
                className="mt-1 text-red-500"
              >
                Account number must be 8-12 digits
              </AppText>
            )}
          </View>

          <View className="mb-6">
            <AppText size="medium" bold className="mb-2">
              Description (Optional)
            </AppText>
            <TextInput
              className="border border-gray-300 rounded-lg p-3 text-lg"
              placeholder="What's this transfer for?"
              value={description}
              onChangeText={setDescription}
              editable={!isLoading}
            />
          </View>

          <Button
            title={isLoading ? "Processing..." : "Transfer"}
            theme="primary"
            onPress={handleTransfer}
            disabled={isLoading}
          />

          <Button
            title="Cancel"
            theme="tertiary"
            onPress={handleClose}
            disabled={isLoading}
          />
        </View>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View className="flex-1 bg-black bg-opacity-50 justify-center items-center p-4">
          <View className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <View className="items-center mb-6">
              <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
                <AppText size="large" bold className="text-green-600">
                  ✓
                </AppText>
              </View>
              <AppText size="heading" bold className="text-center mb-2">
                Transfer Successful!
              </AppText>
              <AppText size="small" color="secondary" className="text-center">
                Your money has been sent successfully
              </AppText>
            </View>

            <View className="bg-gray-50 rounded-xl p-4 mb-6">
              <View className="flex-row justify-between mb-2">
                <AppText size="small" color="secondary">
                  Amount:
                </AppText>
                <AppText size="medium" bold className="text-green-600">
                  ${transferDetails?.amount.toFixed(2)}
                </AppText>
              </View>
              <View className="flex-row justify-between mb-2">
                <AppText size="small" color="secondary">
                  To Account:
                </AppText>
                <AppText size="medium" bold>
                  {transferDetails?.recipientAccount}
                </AppText>
              </View>
              {transferDetails?.description && (
                <View className="flex-row justify-between">
                  <AppText size="small" color="secondary">
                    Description:
                  </AppText>
                  <AppText size="medium" bold>
                    {transferDetails.description}
                  </AppText>
                </View>
              )}
            </View>

            <Button
              title="Done"
              theme="primary"
              onPress={() => {
                setShowSuccessModal(false);
                onClose();
              }}
            />
          </View>
        </View>
      </Modal>
    </Modal>
  );
}
