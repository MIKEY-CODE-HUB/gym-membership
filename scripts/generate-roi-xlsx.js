const path = require('path');
const ExcelJS = require('exceljs');

async function generateRoiWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Iron Yard Fitness Starter Kit';

  const sheet = wb.addWorksheet('ROI Calculator');
  sheet.addRow(['Gym Membership Renewal Engine — ROI Calculator', '', '']);
  sheet.getRow(1).font = { bold: true, size: 13 };

  sheet.addRow(['Parameter', 'Value', 'Notes / Formula']);
  const hdr = sheet.getRow(2);
  hdr.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  hdr.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F2937' } };

  const rows = [
    ['Total Active Members', 200, 'Typical Bengaluru independent gym'],
    ['Members Expiring / Month', 35, 'Input: ~30-40 per month for 200 members'],
    ['Average Monthly Plan Fee (INR)', 1500, 'Input: e.g., Monthly ₹1,500'],
    ['Conservative Renewal Lift (%)', 0.15, '15% extra renewals recovered via D-3 & D-0'],
    ['Setup Fee (Self-Managed, INR)', 11000, '₹10,000–₹12,000 one-time'],
    ['Setup Fee (Managed 1 Year, INR)', 20000, 'Setup + 12 months WhatsApp & n8n hosting'],
    ['Extra Renewals / Month', { formula: 'ROUND(B4*B6,1)' }, 'expiring × 15%'],
    ['Monthly Revenue Saved (INR)', { formula: 'B9*B5' }, 'extra_renewals × avg_fee'],
    ['Annual Revenue Saved (INR)', { formula: 'B10*12' }, 'monthly_savings × 12'],
    ['Payback Period — Self-Managed (Months)', { formula: 'ROUND(B7/B10,2)' }, 'setup / monthly_savings'],
    ['Payback Period — Managed (Months)', { formula: 'ROUND(B8/B10,2)' }, 'setup / monthly_savings'],
  ];

  rows.forEach((r) => sheet.addRow(r));
  sheet.getCell('B5').numFmt = '#,##0';
  sheet.getCell('B6').numFmt = '0%';
  sheet.getCell('B7').numFmt = '#,##0';
  sheet.getCell('B8').numFmt = '#,##0';
  sheet.getCell('B10').numFmt = '#,##0';
  sheet.getCell('B11').numFmt = '#,##0';

  sheet.getColumn(1).width = 38;
  sheet.getColumn(2).width = 18;
  sheet.getColumn(3).width = 44;

  const outPath = path.resolve(__dirname, '../assets/roi-calculator.xlsx');
  await wb.xlsx.writeFile(outPath);
  console.log(`Generated ${outPath}`);
}

generateRoiWorkbook().catch((err) => {
  console.error(err);
  process.exit(1);
});
