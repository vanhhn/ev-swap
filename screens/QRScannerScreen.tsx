import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme, useI18n } from "../contexts";
import { useProfile } from "../hooks/useApi";
import { transactionAPI } from "../services/api";
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSizes,
  FontWeights,
} from "../theme";
import type { RootStackParamList } from "../navigation.types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const QRScannerScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const { t } = useI18n();
  const { profile, refetch: refetchProfile } = useProfile();
  const isDark = theme === "dark";
  const [scanning, setScanning] = useState(false);

  // Simulate QR scan for web/development
  const handleManualInput = () => {
    Alert.prompt(
      "Nhập Station ID",
      "Nhập ID của trạm (1-6)",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: (stationId?: string) => {
            if (stationId) {
              handleQRCodeScanned(stationId);
            }
          },
        },
      ],
      "plain-text"
    );
  };

  const handleQRCodeScanned = async (data: string) => {
    setScanning(false);

    try {
      // Parse QR data - format: STATION_{id}
      const stationId = parseInt(data.replace("STATION_", ""));

      if (isNaN(stationId)) {
        Alert.alert("Lỗi", "QR code không hợp lệ");
        return;
      }

      // Check balance first
      const userBalance = profile?.balance || 0;
      const swapCost = 5000;

      if (userBalance < swapCost) {
        Alert.alert(
          "Số dư không đủ",
          `Cần ${swapCost.toLocaleString()}đ để đổi pin. Số dư hiện tại: ${userBalance.toLocaleString()}đ`,
          [
            {
              text: "Nạp tiền",
              onPress: () => navigation.navigate("Main", { screen: "Wallet" }),
            },
            { text: "Đóng", style: "cancel" },
          ]
        );
        return;
      }

      // Start battery swap transaction
      const result = await transactionAPI.startBatterySwap(stationId);

      if (result.success && result.data) {
        // Refresh profile to update balance
        await refetchProfile();

        Alert.alert(
          "✅ Thành công",
          `Quét trạm thành công!\nTrạm ID: ${stationId}\nPhí đổi pin: ${swapCost.toLocaleString()}đ\n\nVui lòng chọn pin tại trạm!`,
          [
            {
              text: "Xem chi tiết",
              onPress: () => {
                navigation.navigate("StationDetails", {
                  id: stationId.toString(),
                });
              },
            },
          ]
        );
      } else {
        Alert.alert("Lỗi", result.message || "Không thể bắt đầu giao dịch");
      }
    } catch (error) {
      console.error("QR Scan error:", error);
      Alert.alert("Lỗi", "Có lỗi xảy ra khi quét QR code");
    }
  };

  // For web platform, show manual input
  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: isDark
              ? Colors.dark.background
              : Colors.light.background,
          },
        ]}
      >
        <View style={styles.content}>
          <Text
            style={[
              styles.title,
              {
                color: isDark ? Colors.dark.onSurface : Colors.light.onSurface,
              },
            ]}
          >
            📱 QR Scanner
          </Text>
          <Text
            style={[
              styles.subtitle,
              {
                color: isDark
                  ? Colors.dark.textSecondary
                  : Colors.light.textSecondary,
              },
            ]}
          >
            Quét QR code ở trạm sạc để bắt đầu đổi pin
          </Text>

          <View style={styles.qrFrame}>
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerTopRight} />
            <View style={styles.cornerBottomLeft} />
            <View style={styles.cornerBottomRight} />
            <Text style={styles.qrText}>📷</Text>
            <Text
              style={[styles.qrSubtext, { color: Colors.light.textSecondary }]}
            >
              Camera không khả dụng trên Web
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.scanButton,
              {
                backgroundColor: isDark
                  ? Colors.dark.primary
                  : Colors.light.primary,
              },
            ]}
            onPress={handleManualInput}
          >
            <Text style={styles.scanButtonText}>⌨️ Nhập thủ công</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text
              style={[
                styles.cancelButtonText,
                {
                  color: isDark
                    ? Colors.dark.textSecondary
                    : Colors.light.textSecondary,
                },
              ]}
            >
              Hủy
            </Text>
          </TouchableOpacity>

          {/* QR Code Examples */}
          <View style={styles.examplesContainer}>
            <Text
              style={[
                styles.examplesTitle,
                {
                  color: isDark
                    ? Colors.dark.textSecondary
                    : Colors.light.textSecondary,
                },
              ]}
            >
              Ví dụ QR codes:
            </Text>
            {[1, 2, 3, 4, 5, 6].map((id) => (
              <TouchableOpacity
                key={id}
                style={[
                  styles.exampleButton,
                  {
                    backgroundColor: isDark
                      ? Colors.dark.surface
                      : Colors.light.surface,
                  },
                ]}
                onPress={() => handleQRCodeScanned(`STATION_${id}`)}
              >
                <Text
                  style={[
                    styles.exampleText,
                    {
                      color: isDark
                        ? Colors.dark.onSurface
                        : Colors.light.onSurface,
                    },
                  ]}
                >
                  📍 Trạm {id}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    );
  }

  // For native platforms, use actual camera (placeholder for now)
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark
            ? Colors.dark.background
            : Colors.light.background,
        },
      ]}
    >
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: isDark ? Colors.dark.onSurface : Colors.light.onSurface,
            },
          ]}
        >
          📱 QR Scanner
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: isDark
                ? Colors.dark.textSecondary
                : Colors.light.textSecondary,
            },
          ]}
        >
          Quét QR code ở trạm sạc để bắt đầu đổi pin
        </Text>

        <View style={styles.qrFrame}>
          <View style={styles.cornerTopLeft} />
          <View style={styles.cornerTopRight} />
          <View style={styles.cornerBottomLeft} />
          <View style={styles.cornerBottomRight} />
          <Text style={styles.qrText}>📷</Text>
          <Text
            style={[styles.qrSubtext, { color: Colors.light.textSecondary }]}
          >
            Hướng camera vào QR code
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.scanButton,
            {
              backgroundColor: isDark
                ? Colors.dark.primary
                : Colors.light.primary,
            },
          ]}
          onPress={handleManualInput}
        >
          <Text style={styles.scanButtonText}>⌨️ Nhập thủ công</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text
            style={[
              styles.cancelButtonText,
              {
                color: isDark
                  ? Colors.dark.textSecondary
                  : Colors.light.textSecondary,
              },
            ]}
          >
            Hủy
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: FontSizes["3xl"],
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  subtitle: {
    fontSize: FontSizes.base,
    marginBottom: Spacing.xl,
    textAlign: "center",
  },
  qrFrame: {
    width: 300,
    height: 300,
    borderRadius: BorderRadius.lg,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xl,
    position: "relative",
  },
  cornerTopLeft: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: Colors.light.primary,
    borderTopLeftRadius: 8,
  },
  cornerTopRight: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: Colors.light.primary,
    borderTopRightRadius: 8,
  },
  cornerBottomLeft: {
    position: "absolute",
    bottom: 20,
    left: 20,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: Colors.light.primary,
    borderBottomLeftRadius: 8,
  },
  cornerBottomRight: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: Colors.light.primary,
    borderBottomRightRadius: 8,
  },
  qrText: {
    fontSize: 80,
    marginBottom: Spacing.sm,
  },
  qrSubtext: {
    fontSize: FontSizes.sm,
    textAlign: "center",
  },
  scanButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    minWidth: 200,
    alignItems: "center",
  },
  scanButtonText: {
    color: "#FFFFFF",
    fontSize: FontSizes.base,
    fontWeight: FontWeights.bold,
  },
  cancelButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  cancelButtonText: {
    fontSize: FontSizes.base,
    textDecorationLine: "underline",
  },
  examplesContainer: {
    marginTop: Spacing.xl,
    width: "100%",
  },
  examplesTitle: {
    fontSize: FontSizes.sm,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  exampleButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    alignItems: "center",
  },
  exampleText: {
    fontSize: FontSizes.sm,
  },
});

export default QRScannerScreen;
