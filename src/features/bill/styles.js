import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#eef2f7"
  },
  container: {
    width: "100%",
    maxWidth: 920,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingVertical: 18,
    paddingBottom: 92
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    lineHeight: 42
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 18,
    fontSize: 18,
    color: "#334155",
    textAlign: "center",
    lineHeight: 24
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#dbe3ee"
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 8
  },
  cardDescription: {
    fontSize: 15,
    lineHeight: 21,
    color: "#475569",
    marginBottom: 12
  },
  label: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 6
  },
  input: {
    height: 56,
    borderWidth: 1.5,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: "#ffffff",
    marginBottom: 14,
    fontSize: 20,
    color: "#0f172a"
  },
  pickerWrap: {
    borderWidth: 1.5,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    marginBottom: 14,
    overflow: "hidden"
  },
  picker: {
    height: 56,
    color: "#0f172a"
  },
  dateButton: {
    minHeight: 56,
    borderWidth: 1.5,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    marginBottom: 14,
    justifyContent: "center",
    paddingHorizontal: 14
  },
  dateButtonText: {
    fontSize: 20,
    color: "#0f172a"
  },
  webDateInput: {
    width: "100%",
    minHeight: 56,
    borderWidth: 1.5,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    marginBottom: 14,
    paddingHorizontal: 14,
    fontSize: 20,
    color: "#0f172a",
    outlineStyle: "none"
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 10
  },
  modeNote: {
    fontSize: 16,
    color: "#475569",
    marginBottom: 8
  },
  flatHeadRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6
  },
  switchRowCompact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155"
  },
  flatRow: {
    borderWidth: 1,
    borderColor: "#dce6f3",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#f9fbfd"
  },
  flatRowInactive: {
    opacity: 0.65,
    backgroundColor: "#f1f5f9"
  },
  flatHeading: {
    fontSize: 19,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 0
  },
  inputDisabled: {
    backgroundColor: "#e5e7eb"
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: "#1d4ed8",
    borderRadius: 12,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "700"
  },
  buttonDisabled: {
    opacity: 0.7
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: "#334155",
    borderRadius: 12,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12
  },
  buttonSecondaryText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700"
  },
  secondaryButtonRow: {
    marginTop: 10
  },
  summaryLine: {
    fontSize: 19,
    color: "#0f172a",
    marginBottom: 8
  },
  infoLine: {
    fontSize: 16,
    color: "#0f172a",
    marginBottom: 6
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#d2dce8",
    paddingBottom: 8,
    marginBottom: 8
  },
  headerCell: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1e293b",
    letterSpacing: 0.3
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#edf2f7"
  },
  tableRowStriped: {
    backgroundColor: "#f8fafc"
  },
  tableRowInactive: {
    opacity: 0.65
  },
  tableFooter: {
    borderTopWidth: 1,
    borderTopColor: "#cbd5e1",
    borderBottomWidth: 0,
    marginTop: 2
  },
  cell: {
    fontSize: 15,
    color: "#0f172a"
  },
  footerText: {
    fontWeight: "700"
  },
  colFlat: {
    flex: 1.2
  },
  colMinutes: {
    flex: 0.9,
    textAlign: "right"
  },
  colMoney: {
    flex: 1,
    textAlign: "right"
  },
  billShot: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12
  },
  billTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "left",
    marginBottom: 6
  },
  billMetaLarge: {
    fontSize: 12,
    color: "#475569",
    marginBottom: 12
  },
  billSummaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12
  },
  billSummaryCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#f8fafc",
    borderRadius: 6,
    padding: 8
  },
  billSummaryTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4
  },
  billMetaLine: {
    fontSize: 10,
    color: "#1e293b",
    marginBottom: 2
  },
  billHeaderRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#e2e8f0",
    paddingVertical: 5,
    paddingHorizontal: 2
  },
  billHeadCell: {
    fontSize: 8.5,
    fontWeight: "700",
    color: "#111827"
  },
  billColFlat: {
    flex: 1.25
  },
  billColMin: {
    flex: 1,
    textAlign: "center"
  },
  billColMoney: {
    flex: 1.05,
    textAlign: "center"
  },
  billRow: {
    flexDirection: "row",
    paddingVertical: 5,
    paddingHorizontal: 2
  },
  billRowStriped: {
    backgroundColor: "#f8fafc"
  },
  billCell: {
    fontSize: 8.8,
    color: "#111827"
  },
  billTotalRow: {
    flexDirection: "row",
    borderTopWidth: 1.5,
    borderColor: "#93c5fd",
    backgroundColor: "#dbeafe",
    marginTop: 4,
    paddingVertical: 7,
    paddingHorizontal: 2
  },
  billTotalCell: {
    fontSize: 9.2,
    fontWeight: "700",
    color: "#0f172a"
  },
  billFooterMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    gap: 10
  },
  billFooterLine: {
    fontSize: 9.8,
    color: "#475569",
    flex: 1
  },
  billGeneratedNote: {
    fontSize: 9.2,
    color: "#64748b",
    marginTop: 6
  },
  resetButton: {
    minHeight: 52,
    borderRadius: 12,
    backgroundColor: "#b91c1c",
    alignItems: "center",
    justifyContent: "center"
  },
  resetText: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "700"
  }
});
