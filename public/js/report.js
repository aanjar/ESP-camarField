// public/js/report.js (FINAL & SIMPEL)

document.addEventListener("DOMContentLoaded", () => {
  const reportFilterForm = document.getElementById("report-filter-form");
  const reportTableContainer = document.getElementById(
    "report-table-container"
  );
  const csvExportBtn = document.getElementById("csv-export-btn");
  const pdfExportBtn = document.getElementById("pdf-export-btn");

  let reportsData = [];
  const espIp = "192.168.4.1";

  const fetchReports = async (startDate = null, endDate = null) => {
    let url = `http://${espIp}/reports`;
    const params = new URLSearchParams();
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);

    if (params.toString()) {
      url += "?" + params.toString();
    }

    try {
      const response = await fetch(url);
      const reports = await response.json();
      reportsData = reports;
      displayReports(reports);
    } catch (error) {
      console.error("Gagal mengambil data laporan dari API ESP:", error);
      reportTableContainer.innerHTML =
        '<p style="color:red;">Gagal memuat laporan.</p>';
    }
  };

  const displayReports = (reports) => {
    if (!reports || reports.length === 0) {
      reportTableContainer.innerHTML =
        "<p>Tidak ada data laporan yang tersedia.</p>";
      return;
    }

    const table = document.createElement("table");
    table.className = "report-table";
    table.innerHTML = `
            <thead>
                <tr>
                    <th>Waktu</th>
                    <th>Hari Beroperasi</th>
                    <th>PRIMA ENERGY</th>
                    <th>CONTRACTOR</th>
                    <th>Total Personel</th>
                    <th>Man Hours</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;

    const tbody = table.querySelector("tbody");
    reports.forEach((report) => {
      const row = document.createElement("tr");
      const total = report.prima_personnel + report.contractor_personnel;
      row.innerHTML = `
                <td>${new Date(
                  report.timestamp * 1000
                ).toLocaleDateString()}</td>
                <td>${report.hari_operasi}</td>
                <td>${report.prima_personnel}</td>
                <td>${report.contractor_personnel}</td>
                <td>${total}</td>
                <td>${report.comm_man_hours}</td>
            `;
      tbody.appendChild(row);
    });

    reportTableContainer.innerHTML = "";
    reportTableContainer.appendChild(table);
  };

  const exportCSV = () => {
    if (reportsData.length === 0) {
      showCustomModal("Peringatan", "Tidak ada data untuk diekspor.", "alert");
      return;
    }
    let csvContent =
      "data:text/csv;charset=utf-8,Waktu,Hari Beroperasi,PRIMA ENERGY,CONTRACTOR,Total Personel,Man Hours\n";
    reportsData.forEach((report) => {
      const row = [
        new Date(report.timestamp * 1000).toLocaleDateString(),
        report.hari_operasi,
        report.prima_personnel,
        report.contractor_personnel,
        report.prima_personnel + report.contractor_personnel,
        report.comm_man_hours,
      ];
      csvContent += row.join(",") + "\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan_camar_field.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportPDF = () => {
    if (reportsData.length === 0) {
      showCustomModal("Peringatan", "Tidak ada data untuk diekspor.", "alert");
      return;
    }
    if (typeof window.jspdf === "undefined") {
      showCustomModal(
        "Error",
        "Library jsPDF belum dimuat. Coba refresh halaman.",
        "alert"
      );
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("Laporan Riwayat Data CAMAR FIELD", 10, 10);

    const tableColumn = [
      "Waktu",
      "Hari Beroperasi",
      "PRIMA ENERGY",
      "CONTRACTOR",
      "Total Personel",
      "Man Hours",
    ];
    const tableRows = reportsData.map((report) => [
      new Date(report.timestamp * 1000).toLocaleDateString(),
      report.hari_operasi,
      report.prima_personnel,
      report.contractor_personnel,
      report.prima_personnel + report.contractor_personnel,
      report.comm_man_hours,
    ]);
    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.save("laporan_camar_field.pdf");
  };

  reportFilterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const startDate = document.getElementById("start-date").value;
    const endDate = document.getElementById("end-date").value;
    fetchReports(startDate, endDate);
  });

  csvExportBtn.addEventListener("click", exportCSV);
  pdfExportBtn.addEventListener("click", exportPDF);

  fetchReports();
});
