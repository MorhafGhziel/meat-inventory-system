import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { SelectedProduct } from "@/types";

export function exportToExcel(
  selectedProducts: SelectedProduct[],
  totalAmount: number
) {
  const data = [
    ["السعر", "الوزن", "اسم المنتج"],
    ...selectedProducts.map((item) => [
      item.totalPrice.toFixed(2),
      item.kilos,
      item.product.nameAr,
    ]),
    [`مجموع السعر: ${totalAmount.toFixed(2)}`, "", ""],
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(data);

  ws["!cols"] = [{ wch: 15 }, { wch: 12 }, { wch: 25 }];

  const range = XLSX.utils.decode_range(ws["!ref"] || "A1");
  for (let row = range.s.r; row <= range.e.r; row++) {
    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
      if (!ws[cellAddress]) continue;

      ws[cellAddress].s = {
        ...ws[cellAddress].s,
        alignment: {
          horizontal: "center",
          vertical: "center",
          readingOrder: 2,
          textRotation: 0,
        },
        font: {
          name: "Arial",
          size: 12,
          bold: row === 0,
        },
        border: {
          top: { style: "thin", color: { rgb: "000000" } },
          bottom: { style: "thin", color: { rgb: "000000" } },
          left: { style: "thin", color: { rgb: "000000" } },
          right: { style: "thin", color: { rgb: "000000" } },
        },
        fill: {
          fgColor: { rgb: row === 0 ? "4285F4" : "FFFFFF" },
        },
      };

      if (row === 0) {
        ws[cellAddress].s.font.color = { rgb: "FFFFFF" };
      }
    }
  }

  XLSX.utils.book_append_sheet(wb, ws, "ملخص الطلب");

  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
  const filename = `طلب-لحوم-${timestamp}.xlsx`;

  XLSX.writeFile(wb, filename);
}

export function exportToPDF(
  selectedProducts: SelectedProduct[],
  totalAmount: number
) {
  const tempDiv = document.createElement("div");
  tempDiv.style.position = "absolute";
  tempDiv.style.left = "-9999px";
  tempDiv.style.top = "-9999px";
  tempDiv.style.width = "800px";
  tempDiv.style.padding = "20px";
  tempDiv.style.fontFamily = "Arial, sans-serif";
  tempDiv.style.direction = "rtl";
  tempDiv.style.backgroundColor = "white";
  tempDiv.style.color = "black";
  tempDiv.style.fontSize = "14px";
  tempDiv.style.lineHeight = "1.4";

  console.log("Exporting to PDF:", { selectedProducts, totalAmount });

  tempDiv.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px;">
      <div style="font-size: 24px; font-weight: bold; margin-bottom: 10px; color: black;">ملخص طلب منتجات اللحوم</div>
      <div style="font-size: 14px; color: #666;">تم الإنشاء في: ${new Date().toLocaleDateString(
        "ar-SA"
      )}</div>
    </div>
    
    <table style="width: 100%; border-collapse: collapse; margin-top: 20px; border: 1px solid #ddd;">
      <thead>
        <tr>
          <th style="background-color: #4285F4; color: white; padding: 12px; text-align: center; font-weight: bold; border: 1px solid #ddd;">اسم المنتج</th>
          <th style="background-color: #4285F4; color: white; padding: 12px; text-align: center; font-weight: bold; border: 1px solid #ddd;">الوزن</th>
          <th style="background-color: #4285F4; color: white; padding: 12px; text-align: center; font-weight: bold; border: 1px solid #ddd;">السعر</th>
        </tr>
      </thead>
      <tbody>
        ${selectedProducts
          .map(
            (item, index) => `
          <tr style="${index % 2 === 0 ? "background-color: #f5f5f5;" : ""}">
            <td style="padding: 10px; text-align: center; border: 1px solid #ddd; color: black;">${
              item.product.nameAr
            }</td>
            <td style="padding: 10px; text-align: center; border: 1px solid #ddd; color: black;">${
              item.kilos
            } كيلو</td>
            <td style="padding: 10px; text-align: center; border: 1px solid #ddd; color: black;">${item.totalPrice.toFixed(
              2
            )} ريال</td>
          </tr>
        `
          )
          .join("")}
        <tr style="font-weight: bold; background-color: #e8f4fd; border-top: 2px solid #333;">
          <td colspan="2" style="padding: 15px; text-align: center; border: 1px solid #ddd; color: black;">مجموع السعر:</td>
          <td style="padding: 15px; text-align: center; border: 1px solid #ddd; color: black;">${totalAmount.toFixed(
            2
          )} ريال</td>
        </tr>
      </tbody>
    </table>
  `;

  document.body.appendChild(tempDiv);

  setTimeout(() => {
    html2canvas(tempDiv, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: true,
      width: tempDiv.offsetWidth,
      height: tempDiv.offsetHeight,
    })
      .then((canvas) => {
        console.log("Canvas generated:", canvas);

        document.body.removeChild(tempDiv);

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const imgWidth = 210;
        const pageHeight = 295;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;

        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        const timestamp = new Date()
          .toISOString()
          .slice(0, 19)
          .replace(/:/g, "-");
        const filename = `طلب-لحوم-${timestamp}.pdf`;
        pdf.save(filename);
      })
      .catch((error) => {
        console.error("Error generating PDF:", error);
        if (document.body.contains(tempDiv)) {
          document.body.removeChild(tempDiv);
        }
        alert("حدث خطأ في تصدير PDF. يرجى المحاولة مرة أخرى.");
      });
  }, 100);
}
