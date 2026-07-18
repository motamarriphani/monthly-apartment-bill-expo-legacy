import DateTimePicker from "@react-native-community/datetimepicker";
import Constants from "expo-constants";
import * as MediaLibrary from "expo-media-library";
import * as Updates from "expo-updates";
import React, { useMemo, useRef, useState } from "react";
import { Alert, Platform, Pressable, Text, View } from "react-native";
import ViewShot from "react-native-view-shot";

import BillCalculatorLayout from "../features/bill/BillCalculatorLayout";
import { styles } from "../features/bill/styles";
import { buildTemplateData, formatTimestamp } from "../features/bill/model";
import { useBillCalculator } from "../features/bill/useBillCalculator";
import BillTemplateNative from "../templates/BillTemplate.native";

const BillCalculatorNative = () => {
  const controller = useBillCalculator();
  const [updateStatus, setUpdateStatus] = useState("Not checked yet");
  const [lastUpdateCheck, setLastUpdateCheck] = useState("");
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const billShotRef = useRef(null);

  const buildInfo = useMemo(
    () => ({
      appVersion: Constants.expoConfig?.version || "-",
      runtimeVersion: Updates.runtimeVersion || "-",
      updateId: Updates.updateId || "embedded",
      channel: Updates.channel || "not set",
      launchType: Updates.isEmbeddedLaunch ? "Embedded bundle" : "EAS update",
      launchedAt: formatTimestamp(Updates.createdAt)
    }),
    []
  );

  const templateData = useMemo(
    () => buildTemplateData(controller.values, controller.computed),
    [controller.computed, controller.values]
  );

  const downloadBillImage = async () => {
    try {
      const existingPermission = await MediaLibrary.getPermissionsAsync();
      let finalPermission = existingPermission;
      if (!existingPermission.granted) {
        finalPermission = await MediaLibrary.requestPermissionsAsync();
      }
      if (!finalPermission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow Photos/Media permission to save image."
        );
        return;
      }

      const tmpFileUri = await billShotRef.current?.capture?.({
        format: "png",
        quality: 1,
        result: "tmpfile"
      });
      if (!tmpFileUri) {
        throw new Error("capture returned empty file");
      }
      await MediaLibrary.saveToLibraryAsync(tmpFileUri);
      Alert.alert("Done", "Bill image downloaded to gallery.");
    } catch (error) {
      Alert.alert("Error", `Failed to download image. ${error?.message || ""}`);
    }
  };

  const checkForUpdatesNow = async () => {
    if (__DEV__) {
      setUpdateStatus("Dev mode: OTA checks are disabled. Use a preview/production build.");
      setLastUpdateCheck(formatTimestamp(new Date()));
      return;
    }

    setIsCheckingUpdate(true);
    try {
      setUpdateStatus("Checking for updates...");
      const result = await Updates.checkForUpdateAsync();
      if (!result.isAvailable) {
        setUpdateStatus("No update available.");
        return;
      }

      await Updates.fetchUpdateAsync();
      setUpdateStatus("Update downloaded. Tap 'Reload App' to apply.");
    } catch (error) {
      setUpdateStatus(`Check failed: ${error?.message || "Unknown error"}`);
    } finally {
      setLastUpdateCheck(formatTimestamp(new Date()));
      setIsCheckingUpdate(false);
    }
  };

  const reloadAppNow = async () => {
    if (__DEV__) {
      Alert.alert("Dev mode", "Reload using Expo dev controls.");
      return;
    }

    try {
      await Updates.reloadAsync();
    } catch (error) {
      Alert.alert("Reload failed", error?.message || "Could not reload app.");
    }
  };

  const platformInfoSection = (
    <View style={styles.card}>
      <Text style={styles.cardTitle} accessibilityRole="header">
        Build & Update Info
      </Text>
      <Text style={styles.cardDescription}>
        Use this to confirm exactly which app version/update is running.
      </Text>
      <Text style={styles.infoLine}>App Version: {buildInfo.appVersion}</Text>
      <Text style={styles.infoLine}>Runtime Version: {buildInfo.runtimeVersion}</Text>
      <Text style={styles.infoLine}>Channel: {buildInfo.channel}</Text>
      <Text style={styles.infoLine}>Launch Type: {buildInfo.launchType}</Text>
      <Text style={styles.infoLine} selectable>
        Update ID: {buildInfo.updateId}
      </Text>
      <Text style={styles.infoLine}>Launched At: {buildInfo.launchedAt}</Text>
      <Text style={styles.infoLine}>Update Status: {updateStatus}</Text>
      <Text style={styles.infoLine}>Last Checked: {lastUpdateCheck || "-"}</Text>

      <View style={styles.buttonRow}>
        <Pressable
          style={[styles.buttonPrimary, isCheckingUpdate && styles.buttonDisabled]}
          onPress={checkForUpdatesNow}
          accessibilityRole="button"
          accessibilityLabel="Check for app updates now"
          disabled={isCheckingUpdate}
        >
          <Text style={styles.buttonText}>
            {isCheckingUpdate ? "Checking..." : "Check Update Now"}
          </Text>
        </Pressable>
      </View>
      <View style={[styles.buttonRow, styles.secondaryButtonRow]}>
        <Pressable
          style={styles.buttonSecondary}
          onPress={reloadAppNow}
          accessibilityRole="button"
          accessibilityLabel="Reload app to apply update"
        >
          <Text style={styles.buttonSecondaryText}>Reload App</Text>
        </Pressable>
      </View>
    </View>
  );

  const downloadSection = (
    <View style={styles.card}>
      <Text style={styles.cardTitle} accessibilityRole="header">
        Download Bill Image
      </Text>
      <Text style={styles.cardDescription}>
        Generate a PNG image of the bill for sharing in WhatsApp.
      </Text>
      <ViewShot
        ref={billShotRef}
        collapsable={false}
        options={{ format: "png", quality: 1, result: "tmpfile" }}
      >
        <BillTemplateNative data={templateData} />
      </ViewShot>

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

  return (
    <BillCalculatorLayout
      controller={controller}
      keyboardBehavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 30 : 0}
      datePicker={
        controller.ui.showDatePicker ? (
          <DateTimePicker
            value={new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={controller.actions.onDueDateChange}
          />
        ) : null
      }
      platformInfoSection={platformInfoSection}
      downloadSection={downloadSection}
    />
  );
};

export default BillCalculatorNative;
