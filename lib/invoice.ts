import { formatDate, formatMoney, formatTime } from "@/lib/utils";
import type { Booking, User } from "@/types";

export async function downloadBookingInvoice(booking: Booking, user: User) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 48;
  let y = 48;

  // Header band
  doc.setFillColor(10, 8, 6);
  doc.rect(0, 0, pageWidth, 132, "F");
  doc.setFillColor(255, 154, 31);
  doc.circle(margin + 9, 54, 9, "F");
  doc.setFillColor(10, 8, 6);
  doc.circle(margin + 9, 54, 5, "F");

  doc.setTextColor(244, 238, 227);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("StudioSpace", margin + 28, 60);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(190, 180, 165);
  doc.text("CREATIVE SPACE, BOOKED BY THE HOUR", margin + 28, 74);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(255, 154, 31);
  doc.text("INVOICE", pageWidth - margin, 56, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(230, 222, 210);
  doc.text(booking.bookingCode, pageWidth - margin, 74, { align: "right" });
  doc.text(`Issued ${formatDate(new Date().toISOString().slice(0, 10))}`, pageWidth - margin, 88, {
    align: "right",
  });

  y = 168;
  doc.setTextColor(130, 120, 108);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("BILLED TO", margin, y);
  doc.text("HOSTED BY", pageWidth / 2 + 12, y);

  doc.setTextColor(30, 26, 20);
  doc.setFontSize(11);
  doc.text(user.name, margin, y + 17);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(100, 92, 82);
  doc.text(user.email, margin, y + 31);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(30, 26, 20);
  doc.text(booking.ownerName, pageWidth / 2 + 12, y + 17);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(100, 92, 82);
  doc.text(booking.ownerEmail, pageWidth / 2 + 12, y + 31);

  y = 234;
  doc.setDrawColor(226, 217, 203);
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageWidth - margin, y);

  y += 30;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(30, 26, 20);
  doc.text(booking.studioTitle, margin, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(100, 92, 82);
  doc.text(
    `${booking.studioCategory}  ·  ${booking.studioLocation}`,
    margin,
    y + 15,
  );

  const statusColor =
    booking.status === "Confirmed" || booking.status === "Completed"
      ? [21, 128, 61]
      : booking.status === "Pending"
        ? [180, 83, 9]
        : [185, 28, 28];
  doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.roundedRect(pageWidth - margin - 86, y - 15, 86, 22, 11, 11, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text(booking.status.toUpperCase(), pageWidth - margin - 43, y - 1, {
    align: "center",
  });

  y += 46;
  doc.setFillColor(247, 242, 233);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 58, 8, 8, "F");

  const columns = [
    ["SHOOT DATE", formatDate(booking.date)],
    ["TIME", `${formatTime(booking.startTime)} – ${formatTime(booking.endTime)}`],
    ["DURATION", `${booking.hours} ${booking.hours === 1 ? "hour" : "hours"}`],
    ["CREW", `${booking.guests} ${booking.guests === 1 ? "person" : "people"}`],
  ];
  const colWidth = (pageWidth - margin * 2) / columns.length;
  columns.forEach(([label, value], index) => {
    const x = margin + 14 + index * colWidth;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(130, 120, 108);
    doc.text(label, x, y + 20);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(30, 26, 20);
    doc.text(value, x, y + 37);
  });

  y += 92;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(130, 120, 108);
  doc.text("DESCRIPTION", margin, y);
  doc.text("AMOUNT", pageWidth - margin, y, { align: "right" });
  y += 10;
  doc.setDrawColor(226, 217, 203);
  doc.line(margin, y, pageWidth - margin, y);

  const rows: Array<[string, number]> = [
    [
      `${booking.studioTitle} — ${booking.hours} ${booking.hours === 1 ? "hour" : "hours"} at ${formatMoney(booking.hourlyRate)}/hr`,
      booking.subtotal,
    ],
    ["StudioSpace service fee (5%)", booking.serviceFee],
  ];

  y += 22;
  rows.forEach(([label, amount]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(60, 54, 46);
    doc.text(label, margin, y, { maxWidth: pageWidth - margin * 2 - 90 });
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 26, 20);
    doc.text(formatMoney(amount), pageWidth - margin, y, { align: "right" });
    y += 22;
  });

  y += 4;
  doc.setDrawColor(226, 217, 203);
  doc.line(margin, y, pageWidth - margin, y);
  y += 22;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Total due", margin, y);
  doc.setFontSize(15);
  doc.text(formatMoney(booking.total), pageWidth - margin, y, { align: "right" });

  y += 20;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 92, 82);
  doc.text(
    `Refundable security deposit held separately: ${formatMoney(booking.securityDeposit)}`,
    margin,
    y,
  );

  if (booking.note) {
    y += 34;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(130, 120, 108);
    doc.text("NOTE FOR THE HOST", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(60, 54, 46);
    const lines = doc.splitTextToSize(booking.note, pageWidth - margin * 2);
    doc.text(lines, margin, y + 14);
  }

  const footerY = doc.internal.pageSize.getHeight() - 54;
  doc.setDrawColor(226, 217, 203);
  doc.line(margin, footerY - 18, pageWidth - margin, footerY - 18);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(130, 120, 108);
  doc.text(
    "Thank you for creating with StudioSpace. Questions? support@studiospace.com",
    margin,
    footerY,
  );
  doc.text("studiospace-one-mauve.vercel.app", pageWidth - margin, footerY, {
    align: "right",
  });

  doc.save(`StudioSpace-Invoice-${booking.bookingCode}.pdf`);
}
