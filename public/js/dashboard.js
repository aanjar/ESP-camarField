// public/js/dashboard.js (FINAL & SIMPEL)

document.addEventListener("DOMContentLoaded", () => {
  const hariOperasiValue = document.getElementById("hari-operasi-value");
  const primaEnergyValue = document.getElementById("prima-energy-value");
  const contractorValue = document.getElementById("contractor-value");
  const totalOnboardValue = document.getElementById("total-onboard-value");
  const manHoursValue = document.getElementById("man-hours-value");

  const startBtn = document.getElementById("start-btn");
  const resetBtn = document.getElementById("reset-btn");

  const updateDashboard = async () => {
    // PENTING: Ganti dengan IP atau DNS ESP
    const espIp = "192.168.4.1";
    try {
      const response = await fetch(`http://${espIp}/status`);
      const data = await response.json();

      hariOperasiValue.textContent = data.hari_operasi;
      primaEnergyValue.textContent = data.prima_personnel;
      contractorValue.textContent = data.contractor_personnel;
      totalOnboardValue.textContent =
        data.prima_personnel + data.contractor_personnel;
      manHoursValue.textContent = data.comm_man_hours;

      if (data.is_counting) {
        resetBtn.classList.remove("hidden");
        startBtn.classList.add("hidden");
      } else {
        resetBtn.classList.add("hidden");
        startBtn.classList.remove("hidden");
      }
    } catch (error) {
      console.error("Gagal mengambil data dari API ESP:", error);
    }
  };

  updateDashboard();
  setInterval(updateDashboard, 5000);

  startBtn.addEventListener("click", async () => {
    const espIp = "192.168.4.1";
    try {
      const response = await fetch(`http://${espIp}/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: "start" }),
      });
      const result = await response.json();
      showCustomModal("Info", result.message, "alert");
      updateDashboard();
    } catch (error) {
      console.error("Gagal memanggil API Start:", error);
      showCustomModal("Error", "Gagal memulai perhitungan.", "alert");
    }
  });

  resetBtn.addEventListener("click", async () => {
    showCustomModal(
      "Konfirmasi",
      "Apakah Anda yakin ingin mereset perhitungan?",
      "confirm",
      async (result) => {
        if (result) {
          const espIp = "192.168.4.1";
          try {
            const response = await fetch(`http://${espIp}/reset`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ command: "reset" }),
            });
            const result = await response.json();
            showCustomModal("Info", result.message, "alert");
            updateDashboard();
          } catch (error) {
            console.error("Gagal memanggil API Reset:", error);
            showCustomModal("Error", "Gagal mereset perhitungan.", "alert");
          }
        }
      }
    );
  });
});
