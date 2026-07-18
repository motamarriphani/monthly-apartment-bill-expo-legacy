import React from "react";
import { Text, View } from "react-native";

import { styles } from "../features/bill/styles";

const BillTemplateNative = ({ data }) => (
  <View style={styles.billShot}>
    <Text style={styles.billTitle}>MONTHLY WATER BILL</Text>
    <Text style={styles.billMetaLarge}>Month: {data.monthLabel}</Text>

    <View style={styles.billSummaryRow}>
      <View style={styles.billSummaryCard}>
        <Text style={styles.billSummaryTitle}>Water Cost</Text>
        <Text style={styles.billMetaLine}>Tankers: {data.tankerCount}</Text>
        <Text style={styles.billMetaLine}>Price/Tanker: Rs {data.pricePerTanker}</Text>
        <Text style={styles.billMetaLine}>Current Bill: Rs {data.currentWaterBill}</Text>
        <Text style={styles.billMetaLine}>Total Water Cost: Rs {data.totalWaterCost}</Text>
      </View>
      <View style={styles.billSummaryCard}>
        <Text style={styles.billSummaryTitle}>Usage Summary</Text>
        <Text style={styles.billMetaLine}>Total Minutes: {data.totalMinutes}</Text>
        <Text style={styles.billMetaLine}>Per Minute: Rs {data.perMinuteCost}</Text>
        <Text style={styles.billMetaLine}>Active Flats: {data.activeFlatsCount}</Text>
        <Text style={styles.billMetaLine}>Maintained By: Flat {data.maintainedByFlat}</Text>
      </View>
    </View>

    <View style={styles.billHeaderRow}>
      <Text style={[styles.billHeadCell, styles.billColFlat]}>Flat No</Text>
      <Text style={[styles.billHeadCell, styles.billColMin]}>Minutes</Text>
      <Text style={[styles.billHeadCell, styles.billColMoney]}>Water Amt</Text>
      <Text style={[styles.billHeadCell, styles.billColMoney]}>Maint</Text>
      <Text style={[styles.billHeadCell, styles.billColMoney]}>Total</Text>
    </View>
    {data.rows.map((row, index) => (
      <View
        key={`bill-${row.id}`}
        style={[styles.billRow, index % 2 === 1 && styles.billRowStriped]}
      >
        <Text style={[styles.billCell, styles.billColFlat]}>{row.flatNumber}</Text>
        <Text style={[styles.billCell, styles.billColMin]}>{row.minutes}</Text>
        <Text style={[styles.billCell, styles.billColMoney]}>{row.waterAmount}</Text>
        <Text style={[styles.billCell, styles.billColMoney]}>
          {row.maintenanceAmount}
        </Text>
        <Text style={[styles.billCell, styles.billColMoney]}>{row.total}</Text>
      </View>
    ))}

    <View style={styles.billTotalRow}>
      <Text style={[styles.billTotalCell, styles.billColFlat]}>Grand Total</Text>
      <Text style={[styles.billTotalCell, styles.billColMin]}>{data.totalMinutes}</Text>
      <Text style={[styles.billTotalCell, styles.billColMoney]}>
        {data.totalWaterCost}
      </Text>
      <Text style={[styles.billTotalCell, styles.billColMoney]}>
        {data.totalMaintenance}
      </Text>
      <Text style={[styles.billTotalCell, styles.billColMoney]}>{data.grandTotal}</Text>
    </View>

    <View style={styles.billFooterMetaRow}>
      <Text style={styles.billFooterLine}>
        Final Payment Date: {data.finalPaymentDate}
      </Text>
      <Text style={styles.billFooterLine}>Pay To: {data.payTo}</Text>
    </View>
    <Text style={styles.billGeneratedNote}>
      Generated from Monthly Apartment Bill app
    </Text>
  </View>
);

export default BillTemplateNative;
