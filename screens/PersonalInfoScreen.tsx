import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import Header from "../components/Header";
import { useTheme, useI18n } from "../contexts";
import { useProfile } from "../hooks/useApi";
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSizes,
  FontWeights,
} from "../theme";

interface InfoRowProps {
  label: string;
  value: string;
  isDark: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, isDark }) => (
  <View
    style={[
      styles.infoRow,
      { borderBottomColor: isDark ? "#374151" : "#E5E7EB" },
    ]}
  >
    <Text
      style={[
        styles.infoLabel,
        {
          color: isDark
            ? Colors.dark.textSecondary
            : Colors.light.textSecondary,
        },
      ]}
    >
      {label}
    </Text>
    <Text
      style={[
        styles.infoValue,
        { color: isDark ? Colors.dark.onSurface : Colors.light.onSurface },
      ]}
    >
      {value}
    </Text>
  </View>
);

interface InputRowProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "email-address" | "phone-pad";
  isDark: boolean;
}

const InputRow: React.FC<InputRowProps> = ({
  label,
  value,
  onChangeText,
  keyboardType = "default",
  isDark,
}) => (
  <View style={styles.inputRow}>
    <Text
      style={[
        styles.inputLabel,
        {
          color: isDark
            ? Colors.dark.textSecondary
            : Colors.light.textSecondary,
        },
      ]}
    >
      {label}
    </Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
      style={[
        styles.input,
        {
          backgroundColor: isDark ? Colors.dark.background : "#F3F4F6",
          borderColor: isDark ? "#4B5563" : "#D1D5DB",
          color: isDark ? Colors.dark.onSurface : Colors.light.onSurface,
        },
      ]}
    />
  </View>
);

const PersonalInfoScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === "dark";

  const [isEditing, setIsEditing] = useState(false);

  // Use real API data
  const { profile, isLoading, error, updateProfile } = useProfile();

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [originalUserInfo, setOriginalUserInfo] = useState(userInfo);

  // Update userInfo when profile data is loaded
  useEffect(() => {
    if (profile) {
      const newUserInfo = {
        name: profile.fullName || "",
        email: profile.email || "",
        phone: profile.phone || "",
      };
      setUserInfo(newUserInfo);
      setOriginalUserInfo(newUserInfo);
    }
  }, [profile]);

  const handleEdit = () => {
    setOriginalUserInfo(userInfo);
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const result = await updateProfile({
        fullName: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
      });

      if (result.success) {
        setIsEditing(false);
        setOriginalUserInfo(userInfo);
        Alert.alert("Thành công", "Cập nhật thông tin thành công!");
      } else {
        Alert.alert("Lỗi", result.message || "Không thể cập nhật thông tin");
      }
    } catch (err) {
      Alert.alert("Lỗi", "Có lỗi xảy ra khi cập nhật thông tin");
    }
  };

  const handleCancel = () => {
    setUserInfo(originalUserInfo);
    setIsEditing(false);
  };

  const handleInputChange =
    (field: keyof typeof userInfo) => (text: string) => {
      setUserInfo({ ...userInfo, [field]: text });
    };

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
      <Header title={t("personalInfo.title")} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: isDark
                ? Colors.dark.surface
                : Colors.light.surface,
            },
          ]}
        >
          {isEditing ? (
            <View style={styles.editForm}>
              <InputRow
                label={t("personalInfo.name")}
                value={userInfo.name}
                onChangeText={handleInputChange("name")}
                isDark={isDark}
              />
              <InputRow
                label={t("personalInfo.email")}
                value={userInfo.email}
                onChangeText={handleInputChange("email")}
                keyboardType="email-address"
                isDark={isDark}
              />
              <InputRow
                label={t("personalInfo.phone")}
                value={userInfo.phone}
                onChangeText={handleInputChange("phone")}
                keyboardType="phone-pad"
                isDark={isDark}
              />
            </View>
          ) : (
            <>
              <InfoRow
                label={t("personalInfo.name")}
                value={userInfo.name}
                isDark={isDark}
              />
              <InfoRow
                label={t("personalInfo.email")}
                value={userInfo.email}
                isDark={isDark}
              />
              <InfoRow
                label={t("personalInfo.phone")}
                value={userInfo.phone}
                isDark={isDark}
              />
              <InfoRow
                label={t("personalInfo.memberSince")}
                value="Oct 2023"
                isDark={isDark}
              />
            </>
          )}
        </View>

        <View style={styles.buttonContainer}>
          {isEditing ? (
            <View style={styles.editButtons}>
              <TouchableOpacity
                onPress={handleCancel}
                style={[
                  styles.button,
                  styles.buttonHalf,
                  { backgroundColor: isDark ? "#4B5563" : "#E5E7EB" },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.buttonText,
                    {
                      color: isDark
                        ? Colors.dark.onSurface
                        : Colors.light.onSurface,
                    },
                  ]}
                >
                  {t("common.cancel")}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSave}
                style={[
                  styles.button,
                  styles.buttonHalf,
                  {
                    backgroundColor: isDark
                      ? Colors.dark.primary
                      : Colors.light.primary,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: isDark ? "#000000" : "#FFFFFF" },
                  ]}
                >
                  {t("personalInfo.saveButton")}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleEdit}
              style={[
                styles.button,
                {
                  backgroundColor: isDark
                    ? Colors.dark.primary
                    : Colors.light.primary,
                },
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.buttonText,
                  { color: isDark ? "#000000" : "#FFFFFF" },
                ]}
              >
                {t("personalInfo.editButton")}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Spacing.xl,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  infoCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontSize: FontSizes.base,
  },
  infoValue: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.medium,
  },
  editForm: {
    gap: Spacing.md,
  },
  inputRow: {
    paddingVertical: Spacing.sm,
  },
  inputLabel: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.medium,
    marginBottom: Spacing.xs,
  },
  input: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    fontSize: FontSizes.base,
  },
  buttonContainer: {
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  editButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  button: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
  },
  buttonHalf: {
    flex: 1,
  },
  buttonText: {
    fontSize: FontSizes.base,
    fontWeight: FontWeights.bold,
  },
});

export default PersonalInfoScreen;
