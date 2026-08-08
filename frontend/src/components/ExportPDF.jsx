import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ExportPDF({ projectName, dimensions, result, currency = 'INR' }) {
  function handleExport() {
    const doc = new jsPDF();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('Material Cost & Quantity Estimate', 14, 18);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Project: ${projectName || 'Untitled Project'}`, 14, 28);
    if (dimensions) {
      doc.text(
        `Dimensions: ${dimensions.length} x ${dimensions.width} x ${dimensions.height} ${dimensions.unit}`,
        14,
        35
      );
    }
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 42);

    autoTable(doc, {
      startY: 50,
      head: [['Material', 'Qty', 'Unit', 'Rate', 'Subtotal']],
      body: result.costBreakdown.map((r) => [
        r.item,
        String(r.quantity),
        r.unit,
        r.rate.toFixed(2),
        r.subtotal.toFixed(2),
      ]),
      headStyles: { fillColor: [11, 37, 69] },
      foot: [['', '', '', 'Total', `${currency} ${result.totalCost.toFixed(2)}`]],
      footStyles: { fillColor: [242, 183, 5], textColor: [11, 37, 69], fontStyle: 'bold' },
    });

    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(
      'Estimate for early-stage budgeting only. Confirm quantities with a site engineer before ordering.',
      14,
      doc.lastAutoTable.finalY + 10
    );

    doc.save(`${(projectName || 'estimate').replace(/\s+/g, '_')}_quotation.pdf`);
  }

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-2 rounded border-2 border-blueprint-900 text-blueprint-900 hover:bg-blueprint-900 hover:text-white font-mono text-sm px-4 py-2 transition-colors"
    >
      ⬇ Export PDF Quotation
    </button>
  );
}
