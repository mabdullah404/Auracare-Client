import { jsPDF } from "jspdf";

/**
 * Generates and downloads a crisp clinical PDF Consultation Invoice
 * with AuraCare branding, appointment details, doctor BMDC number,
 * fee breakdown, transaction ID, and payment confirmation.
 */
export function downloadConsultationInvoice(record) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header Banner (Clinical Teal #0D9488)
  doc.setFillColor(13, 148, 136);
  doc.rect(0, 0, pageWidth, 95, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("AuraCare", 44, 46);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Next-Gen Telehealth & Specialist Care Platform", 44, 65);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("CONSULTATION INVOICE", pageWidth - 44, 46, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Ref: ${record.bookingRef || "N/A"}`, pageWidth - 44, 65, { align: "right" });

  // Status Pill
  let y = 128;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Payment & Consultation Summary", 44, y);

  const isPaid = String(record.paymentStatus || "").toLowerCase() === "paid";
  doc.setFillColor(isPaid ? 240 : 254, isPaid ? 253 : 242, isPaid ? 250 : 242);
  doc.roundedRect(pageWidth - 150, y - 14, 106, 22, 6, 6, "F");
  doc.setTextColor(isPaid ? 13 : 185, isPaid ? 148 : 28, isPaid ? 136 : 28);
  doc.setFontSize(10);
  doc.text(isPaid ? "PAYMENT PAID" : "UNPAID", pageWidth - 97, y, { align: "center" });

  // Divider
  y += 18;
  doc.setDrawColor(226, 232, 240);
  doc.line(44, y, pageWidth - 44, y);

  // Two-column Details
  y += 26;
  const leftX = 44;
  const rightX = pageWidth / 2 + 12;

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("PATIENT INFORMATION", leftX, y);
  doc.text("SPECIALIST DETAILS", rightX, y);

  y += 18;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(record.patientName || "AuraCare Patient", leftX, y);
  doc.text(record.doctorName || "Specialist", rightX, y);

  y += 16;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(record.patientEmail || "—", leftX, y);
  doc.text(record.department || "Clinical Consultation", rightX, y);

  y += 15;
  doc.text(`Phone: ${record.contactPhone || "—"}`, leftX, y);
  doc.text(`BMDC Reg: ${record.doctorBmdc || "BMDC-VERIFIED"}`, rightX, y);

  y += 15;
  doc.text(`Date: ${record.date || new Date(record.timestamp || Date.now()).toLocaleDateString()}`, leftX, y);
  doc.text(`Clinic: ${record.clinicAffiliation || "AuraCare Telehealth"}`, rightX, y);

  if (record.timeSlot) {
    y += 15;
    doc.text(`Time Slot: ${record.timeSlot} (${record.mode || "Online"})`, leftX, y);
  }

  // Fee Breakdown Table
  y += 38;
  doc.setFillColor(248, 250, 252);
  doc.rect(44, y, pageWidth - 88, 28, "F");
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Description", 56, y + 18);
  doc.text("Amount (BDT)", pageWidth - 56, y + 18, { align: "right" });

  const fee = Number(record.consultationFee ?? record.amount ?? 0);

  y += 46;
  doc.setFont("helvetica", "normal");
  doc.text(
    `Specialist Consultation Fee — ${record.doctorName || "Doctor"} (${record.department || "General"})`,
    56,
    y
  );
  doc.text(`BDT ${fee.toLocaleString()}`, pageWidth - 56, y, { align: "right" });

  y += 22;
  doc.text("Platform & Digital Prescription Service Fee", 56, y);
  doc.text("BDT 0", pageWidth - 56, y, { align: "right" });

  y += 18;
  doc.setDrawColor(226, 232, 240);
  doc.line(44, y, pageWidth - 44, y);

  y += 24;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(13, 148, 136);
  doc.text("Total Paid", 56, y);
  doc.text(`BDT ${fee.toLocaleString()}`, pageWidth - 56, y, { align: "right" });

  // Transaction Box
  y += 40;
  doc.setFillColor(240, 253, 250);
  doc.roundedRect(44, y, pageWidth - 88, 68, 8, 8, "F");
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Transaction Verification", 58, y + 22);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Transaction ID: ${record.transactionId || "Pending"}`, 58, y + 40);
  doc.text(`Payment Gateway: ${record.gateway || "SSLCommerz"}  |  Currency: BDT`, 58, y + 55);

  // Footer Disclaimer
  const footerY = doc.internal.pageSize.getHeight() - 56;
  doc.setDrawColor(226, 232, 240);
  doc.line(44, footerY - 12, pageWidth - 44, footerY - 12);
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    "This is an electronically generated consultation invoice from AuraCare Telehealth Platform.",
    pageWidth / 2,
    footerY + 4,
    { align: "center" }
  );
  doc.text(
    "© 2026 AuraCare. All rights reserved. | support@auracare.com",
    pageWidth / 2,
    footerY + 18,
    { align: "center" }
  );

  doc.save(`AuraCare-Invoice-${record.bookingRef || record.transactionId || "receipt"}.pdf`);
}
