import React from "react";
import { Picker } from "@react-native-picker/picker";
import {
  KeyboardAvoidingView,
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View
} from "react-native";

import {
  BILLING_PERIOD_OPTIONS,
  DEFAULT_FLAT_NUMBERS,
  formatBillingPeriod,
  formatPerMinute,
  roundRupee
} from "./model";
import { styles } from "./styles";

const BillCalculatorLayout = ({
  controller,
  keyboardBehavior,
  keyboardVerticalOffset,
  dateField,
  datePicker,
  platformInfoSection,
  downloadSection
}) => {
  const { values, computed, actions } = controller;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={keyboardBehavior}
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <Text style={styles.title}>Monthly Water Bill</Text>
          <Text style={styles.subtitle}>Apartment Calculator</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              Monthly Inputs
            </Text>
            <Text style={styles.cardDescription}>
              Enter month and bill values. Totals update automatically.
            </Text>
            <Text style={styles.label}>Billing period</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={formatBillingPeriod(values.monthLabel, values.billYear)}
                onValueChange={(value) => actions.setBillingPeriod(value)}
                accessibilityLabel="Billing period"
                style={styles.picker}
              >
                {BILLING_PERIOD_OPTIONS.map((period) => (
                  <Picker.Item
                    key={period.label}
                    label={period.label}
                    value={period.label}
                  />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Maintained by flat no.</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={values.maintainedByFlat}
                onValueChange={(value) =>
                  actions.setField("maintainedByFlat", value)
                }
                accessibilityLabel="Maintained by flat number"
                style={styles.picker}
              >
                <Picker.Item label="Select flat" value="" />
                {DEFAULT_FLAT_NUMBERS.map((flatNo) => (
                  <Picker.Item key={`maint-${flatNo}`} label={flatNo} value={flatNo} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Final payment date</Text>
            {dateField || (
              <Pressable
                style={styles.dateButton}
                onPress={actions.openDatePicker}
                accessibilityRole="button"
                accessibilityLabel="Select final payment date"
              >
                <Text style={styles.dateButtonText}>
                  {values.finalPaymentDate || "Select date"}
                </Text>
              </Pressable>
            )}

            <Text style={styles.label}>Pay to</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={values.payTo}
                onValueChange={(value) => actions.setField("payTo", value)}
                accessibilityLabel="Pay to flat number"
                style={styles.picker}
              >
                <Picker.Item label="Select flat" value="" />
                {DEFAULT_FLAT_NUMBERS.map((flatNo) => (
                  <Picker.Item key={`pay-${flatNo}`} label={flatNo} value={flatNo} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Number of tankers</Text>
            <TextInput
              value={values.tankers}
              onChangeText={(value) => actions.setField("tankers", value)}
              placeholder="0"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              accessibilityLabel="Number of tankers"
              style={styles.input}
            />

            <Text style={styles.label}>Price per tanker (Rs)</Text>
            <TextInput
              value={values.pricePerTanker}
              onChangeText={(value) => actions.setField("pricePerTanker", value)}
              placeholder="0"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              accessibilityLabel="Price per tanker in rupees"
              style={styles.input}
            />

            <Text style={styles.label}>Current water bill (optional, Rs)</Text>
            <TextInput
              value={values.currentWaterBill}
              onChangeText={(value) => actions.setField("currentWaterBill", value)}
              placeholder="0"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              accessibilityLabel="Current water bill"
              style={styles.input}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              Maintenance
            </Text>
            <Text style={styles.cardDescription}>
              Use one common maintenance amount, or switch to per-flat mode.
            </Text>
            <View style={styles.switchRow}>
              <Text style={styles.label}>Per-flat maintenance mode</Text>
              <Switch
                value={values.maintenanceMode === "perFlat"}
                onValueChange={(value) =>
                  actions.setField("maintenanceMode", value ? "perFlat" : "global")
                }
                accessibilityLabel="Toggle per-flat maintenance mode"
              />
            </View>

            {values.maintenanceMode === "global" ? (
              <>
                <Text style={styles.label}>Maintenance per flat (Rs)</Text>
                <TextInput
                  value={values.globalMaintenance}
                  onChangeText={(value) =>
                    actions.setField("globalMaintenance", value)
                  }
                  placeholder="0"
                  placeholderTextColor="#64748b"
                  keyboardType="numeric"
                  accessibilityLabel="Maintenance per flat in rupees"
                  style={styles.input}
                />
              </>
            ) : (
              <Text style={styles.modeNote}>
                Enter maintenance amount inside each flat row.
              </Text>
            )}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              Flats
            </Text>
            <Text style={styles.cardDescription}>
              Keep flats active when occupied. Inactive flats are excluded from totals.
            </Text>
            <Text style={styles.modeNote}>
              Total rows: {values.flats.length} | Active: {computed.activeFlatsCount}
            </Text>

            {values.flats.map((flat) => (
              <View
                key={flat.id}
                style={[styles.flatRow, !flat.isActive && styles.flatRowInactive]}
              >
                <View style={styles.flatHeadRow}>
                  <Text style={styles.flatHeading}>Flat {flat.flatNumber}</Text>
                  <View style={styles.switchRowCompact}>
                    <Text style={styles.switchLabel}>
                      {flat.isActive ? "Active" : "Inactive"}
                    </Text>
                    <Switch
                      value={flat.isActive}
                      onValueChange={(value) =>
                        actions.toggleFlatActive(flat.id, value)
                      }
                      accessibilityLabel={`Toggle flat ${flat.flatNumber} active`}
                    />
                  </View>
                </View>
                <Text style={styles.label}>Minutes used</Text>
                <TextInput
                  value={flat.minutes}
                  onChangeText={(value) =>
                    actions.updateFlatField(flat.id, "minutes", value)
                  }
                  placeholder="0"
                  placeholderTextColor="#64748b"
                  keyboardType="numeric"
                  editable={flat.isActive}
                  accessibilityLabel={`Minutes used for flat ${flat.flatNumber}`}
                  style={[styles.input, !flat.isActive && styles.inputDisabled]}
                />
                {values.maintenanceMode === "perFlat" ? (
                  <>
                    <Text style={styles.label}>Maintenance (Rs)</Text>
                    <TextInput
                      value={flat.maintenance}
                      onChangeText={(value) =>
                        actions.updateFlatField(flat.id, "maintenance", value)
                      }
                      placeholder="0"
                      placeholderTextColor="#64748b"
                      keyboardType="numeric"
                      editable={flat.isActive}
                      accessibilityLabel={`Maintenance for flat ${flat.flatNumber}`}
                      style={[styles.input, !flat.isActive && styles.inputDisabled]}
                    />
                  </>
                ) : null}
              </View>
            ))}

            <View style={styles.buttonRow}>
              <Pressable
                style={styles.buttonPrimary}
                onPress={actions.restoreDefaultFlats}
                accessibilityRole="button"
                accessibilityLabel="Restore all default flats"
              >
                <Text style={styles.buttonText}>Restore Default Flats</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              Summary
            </Text>
            <Text style={styles.summaryLine}>
              Month: {formatBillingPeriod(values.monthLabel, values.billYear)}
            </Text>
            <Text style={styles.summaryLine}>
              Total Water Cost: Rs {roundRupee(computed.totalWaterCost)}
            </Text>
            <Text style={styles.summaryLine}>Total Minutes: {computed.totalMinutes}</Text>
            <Text style={styles.summaryLine}>
              Per Minute Cost: Rs {formatPerMinute(computed.perMinuteCost)}
            </Text>
            <Text style={styles.summaryLine}>
              Maintained By: Flat {values.maintainedByFlat.trim() || "-"}
            </Text>
            <Text style={styles.summaryLine}>
              Final Payment Date: {values.finalPaymentDate.trim() || "-"}
            </Text>
            <Text style={styles.summaryLine}>Pay To: {values.payTo.trim() || "-"}</Text>
          </View>

          {platformInfoSection}

          <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">
              Flat-wise Breakdown
            </Text>
            <Text style={styles.cardDescription}>
              Water and maintenance amount per flat.
            </Text>
            <View style={styles.tableHeader}>
              <Text style={[styles.headerCell, styles.colFlat]}>Flat</Text>
              <Text style={[styles.headerCell, styles.colMinutes]}>Min</Text>
              <Text style={[styles.headerCell, styles.colMoney]}>Water</Text>
              <Text style={[styles.headerCell, styles.colMoney]}>Maint</Text>
              <Text style={[styles.headerCell, styles.colMoney]}>Total</Text>
            </View>
            {computed.perFlat.map((row, index) => (
              <View
                key={row.id}
                style={[
                  styles.tableRow,
                  index % 2 === 1 && styles.tableRowStriped,
                  !row.isActive && styles.tableRowInactive
                ]}
              >
                <Text style={[styles.cell, styles.colFlat]} numberOfLines={1}>
                  {row.flatNumber}
                  {!row.isActive ? " (off)" : ""}
                </Text>
                <Text style={[styles.cell, styles.colMinutes]}>{row.minutes}</Text>
                <Text style={[styles.cell, styles.colMoney]}>
                  {roundRupee(row.waterAmount)}
                </Text>
                <Text style={[styles.cell, styles.colMoney]}>
                  {roundRupee(row.maintenanceAmount)}
                </Text>
                <Text style={[styles.cell, styles.colMoney]}>
                  {roundRupee(row.total)}
                </Text>
              </View>
            ))}
            <View style={[styles.tableRow, styles.tableFooter]}>
              <Text style={[styles.cell, styles.colFlat, styles.footerText]}>TOTAL</Text>
              <Text style={[styles.cell, styles.colMinutes, styles.footerText]}>
                {computed.totalMinutes}
              </Text>
              <Text style={[styles.cell, styles.colMoney, styles.footerText]}>
                {roundRupee(computed.totalWaterCost)}
              </Text>
              <Text style={[styles.cell, styles.colMoney, styles.footerText]}>
                {roundRupee(computed.totalMaintenance)}
              </Text>
              <Text style={[styles.cell, styles.colMoney, styles.footerText]}>
                {roundRupee(computed.grandTotal)}
              </Text>
            </View>
          </View>

          {downloadSection}

          <Pressable
            style={styles.resetButton}
            onPress={actions.resetMonth}
            accessibilityRole="button"
            accessibilityLabel="Reset month values"
          >
            <Text style={styles.resetText}>Reset Month</Text>
          </Pressable>
        </ScrollView>
        {datePicker}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default BillCalculatorLayout;
