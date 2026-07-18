const WIDTH = 1240;
const TOP_AREA_HEIGHT = 350;
const ROW_HEIGHT = 44;
const FOOTER_HEIGHT = 190;

export const drawWebBillTemplate = (ctx, data) => {
  const rowCount = data.rows.length;
  const height = TOP_AREA_HEIGHT + rowCount * ROW_HEIGHT + FOOTER_HEIGHT;
  const left = 42;
  const contentWidth = WIDTH - left * 2;

  ctx.canvas.width = WIDTH;
  ctx.canvas.height = height;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, WIDTH, height);

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 42px Arial";
  ctx.fillText("MONTHLY WATER BILL", left, 58);

  ctx.fillStyle = "#475569";
  ctx.font = "500 22px Arial";
  ctx.fillText(`Month: ${data.monthLabel}`, left, 96);

  const boxTop = 122;
  const boxHeight = 182;
  const boxGap = 24;
  const boxWidth = (contentWidth - boxGap) / 2;

  const drawBox = (x, title) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(x, boxTop, boxWidth, boxHeight);
    ctx.strokeStyle = "#dbe3ee";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, boxTop, boxWidth, boxHeight);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 24px Arial";
    ctx.fillText(title, x + 14, boxTop + 34);
  };

  drawBox(left, "Water Cost");
  drawBox(left + boxWidth + boxGap, "Usage Summary");

  ctx.fillStyle = "#1e293b";
  ctx.font = "500 21px Arial";
  ctx.fillText(`Tankers: ${data.tankerCount}`, left + 16, boxTop + 72);
  ctx.fillText(
    `Price/Tanker: Rs ${data.pricePerTanker}`,
    left + 16,
    boxTop + 104
  );
  ctx.fillText(`Current Bill: Rs ${data.currentWaterBill}`, left + 16, boxTop + 136);
  ctx.fillText(
    `Total Water Cost: Rs ${data.totalWaterCost}`,
    left + 16,
    boxTop + 168
  );

  const rightBoxX = left + boxWidth + boxGap + 16;
  ctx.fillText(`Total Minutes: ${data.totalMinutes}`, rightBoxX, boxTop + 72);
  ctx.fillText(`Per Minute: Rs ${data.perMinuteCost}`, rightBoxX, boxTop + 104);
  ctx.fillText(`Active Flats: ${data.activeFlatsCount}`, rightBoxX, boxTop + 136);
  ctx.fillText(
    `Maintained By: Flat ${data.maintainedByFlat}`,
    rightBoxX,
    boxTop + 168
  );

  const yStart = boxTop + boxHeight + 46;
  const xFlat = left + 10;
  const xMin = left + 280;
  const xWater = left + 490;
  const xMaint = left + 710;
  const xTotal = left + 940;

  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(left, yStart - 32, contentWidth, 42);

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 22px Arial";
  ctx.fillText("Flat No", xFlat, yStart);
  ctx.fillText("Minutes", xMin, yStart);
  ctx.fillText("Water Amt", xWater, yStart);
  ctx.fillText("Maint", xMaint, yStart);
  ctx.fillText("Total", xTotal, yStart);

  let y = yStart + 36;
  ctx.font = "500 21px Arial";
  data.rows.forEach((row, index) => {
    if (index % 2 === 1) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(left, y - 28, contentWidth, ROW_HEIGHT);
    }
    ctx.fillStyle = "#111827";
    ctx.fillText(String(row.flatNumber), xFlat, y);
    ctx.fillText(String(row.minutes), xMin, y);
    ctx.fillText(String(row.waterAmount), xWater, y);
    ctx.fillText(String(row.maintenanceAmount), xMaint, y);
    ctx.fillText(String(row.total), xTotal, y);
    y += ROW_HEIGHT;
  });

  ctx.fillStyle = "#dbeafe";
  ctx.fillRect(left, y - 26, contentWidth, 46);
  ctx.fillStyle = "#0f172a";
  ctx.font = "700 22px Arial";
  ctx.fillText("Grand Total", xFlat, y + 6);
  ctx.fillText(String(data.totalMinutes), xMin, y + 6);
  ctx.fillText(String(data.totalWaterCost), xWater, y + 6);
  ctx.fillText(String(data.totalMaintenance), xMaint, y + 6);
  ctx.fillText(String(data.grandTotal), xTotal, y + 6);

  ctx.fillStyle = "#475569";
  ctx.font = "500 19px Arial";
  ctx.fillText(`Final Payment Date: ${data.finalPaymentDate}`, left, y + 64);
  ctx.fillText(`Pay To: ${data.payTo}`, left + 560, y + 64);
  ctx.fillText("Generated from Monthly Apartment Bill app", left, y + 104);
};

export const createWebBillDataUrl = (data) => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not create image.");
  }

  drawWebBillTemplate(ctx, data);
  return canvas.toDataURL("image/png");
};
