import Constants from "expo-constants";
import { Agentation } from "agentation";
import React, { useMemo } from "react";
import { Alert, Platform, Pressable, Text, View } from "react-native";

import BillCalculatorLayout from "../features/bill/BillCalculatorLayout";
import { styles } from "../features/bill/styles";
import {
  buildTemplateData,
  formatDateInputValue,
  parseDateInputValue,
  formatTimestamp
} from "../features/bill/model";
import { useBillCalculator } from "../features/bill/useBillCalculator";
import { createWebBillDataUrl } from "../templates/BillTemplate.web";

const BillCalculatorWeb = () => {
  const controller = useBillCalculator();

  const webInfo = useMemo(
    () => ({
      appVersion: Constants.expoConfig?.version || "-",
      launchedAt: formatTimestamp(new Date())
    }),
    []
  );

  const templateData = useMemo(
    () => buildTemplateData(controller.values, controller.computed),
    [controller.computed, controller.values]
  );

  const downloadBillImage = async () => {
    try {
      const dataUrl = createWebBillDataUrl(templateData);
      const link = document.createElement("a");
      link.download = `water-bill-${templateData.monthLabel.replace(/\s+/g, "-")}.png`;
      link.href = dataUrl;
      link.click();
      Alert.alert("Done", "Bill image downloaded.");
    } catch (error) {
      Alert.alert("Error", `Failed to download image. ${error?.message || ""}`);
    }
  };

  const platformInfoSection = (
    <View style={styles.card}>
      <Text style={styles.cardTitle} accessibilityRole="header">
        Web Build Info
      </Text>
      <Text style={styles.cardDescription}>
        This web version uses browser refresh/download behavior instead of native OTA update flow.
      </Text>
      <Text style={styles.infoLine}>App Version: {webInfo.appVersion}</Text>
      <Text style={styles.infoLine}>Platform: Web</Text>
      <Text style={styles.infoLine}>Refresh: Use the browser refresh button</Text>
      <Text style={styles.infoLine}>
        Bill Export: Downloads directly as PNG in the browser
      </Text>
      <Text style={styles.infoLine}>Loaded At: {webInfo.launchedAt}</Text>
    </View>
  );

  const downloadSection = (
    <View style={styles.card}>
      <Text style={styles.cardTitle} accessibilityRole="header">
        Download Bill Image
      </Text>
      <Text style={styles.cardDescription}>
        Generate a PNG image from the web template for sharing in WhatsApp.
      </Text>
      <Pressable
        style={styles.buttonPrimary}
        onPress={downloadBillImage}
        accessibilityRole="button"
        accessibilityLabel="Download bill image as PNG"
      >
        <Text style={styles.buttonText}>Download Image</Text>
      </Pressable>
    </View>
  );

  const dateField = (
    <input
      type="date"
      value={formatDateInputValue(controller.values.finalPaymentDate)}
      onChange={(event) => {
        controller.actions.setField(
          "finalPaymentDate",
          parseDateInputValue(event.target.value)
        );
      }}
      aria-label="Select final payment date"
      style={styles.webDateInput}
    />
  );

  return (
    <>
      <BillCalculatorLayout
        controller={controller}
        keyboardBehavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 30 : 0}
        dateField={dateField}
        datePicker={null}
        platformInfoSection={platformInfoSection}
        downloadSection={downloadSection}
      />
      {__DEV__ ? <Agentation /> : null}
    </>
  );
};

export default BillCalculatorWeb;
