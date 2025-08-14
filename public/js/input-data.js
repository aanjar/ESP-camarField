// public/js/input-data.js (FINAL & SIMPEL)

document.addEventListener("DOMContentLoaded", () => {
  const primaEnergyInput = document.getElementById("prima-energy");
  const contractorInput = document.getElementById("contractor");
  const totalOnboardInput = document.getElementById("total-onboard");
  const displayForm = document.getElementById("display-form");

  function updateTotalOnboard() {
    const prima = parseInt(primaEnergyInput.value) || 0;
    const contractor = parseInt(contractorInput.value) || 0;
    totalOnboardInput.value = prima + contractor;
  }

  primaEnergyInput.addEventListener("input", updateTotalOnboard);
  contractorInput.addEventListener("input", updateTotalOnboard);
  updateTotalOnboard();

  displayForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const primaPersonel = parseInt(primaEnergyInput.value) || 0;
    const contractorPersonel = parseInt(contractorInput.value) || 0;
    const totalPersonel = primaPersonel + contractorPersonel;

    if (totalPersonel === 0) {
      showCustomModal(
        "Peringatan",
        "Jumlah total personel tidak boleh 0.",
        "alert"
      );
      return;
    }

    const commandData = {
      command: "update",
      prima: primaPersonel,
      contractor: contractorPersonel,
    };

    const espIp = "192.168.4.1";
    try {
      const response = await fetch(`http://${espIp}/update-personnel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(commandData),
      });
      const result = await response.json();
      showCustomModal("Info", result.message, "alert");
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    } catch (error) {
      console.error("Gagal mengupdate data personel:", error);
      showCustomModal("Error", "Gagal mengupdate data personel.", "alert");
    }
  });
});
