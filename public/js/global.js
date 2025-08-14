// public/js/global.js (FINAL & SIMPEL)

const showCustomModal = (title, message, type = "alert", callback = null) => {
  const modalOverlay = document.getElementById("custom-modal");
  if (!modalOverlay) {
    if (type === "confirm") {
      const result = confirm(message);
      if (callback) callback(result);
    } else {
      alert(message);
    }
    return;
  }

  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");
  const modalOkBtn = document.getElementById("modal-ok-btn");
  const modalCancelBtn = document.getElementById("modal-cancel-btn");

  modalTitle.textContent = title;
  modalMessage.textContent = message;

  if (type === "confirm") {
    modalCancelBtn.classList.remove("hidden");
    modalOkBtn.textContent = "Ya";

    modalOkBtn.replaceWith(modalOkBtn.cloneNode(true));
    modalCancelBtn.replaceWith(modalCancelBtn.cloneNode(true));

    document.getElementById("modal-ok-btn").addEventListener("click", () => {
      modalOverlay.classList.add("hidden");
      if (callback) callback(true);
    });
    document
      .getElementById("modal-cancel-btn")
      .addEventListener("click", () => {
        modalOverlay.classList.add("hidden");
        if (callback) callback(false);
      });
  } else {
    modalCancelBtn.classList.add("hidden");
    modalOkBtn.textContent = "OK";

    modalOkBtn.replaceWith(modalOkBtn.cloneNode(true));

    document.getElementById("modal-ok-btn").addEventListener("click", () => {
      modalOverlay.classList.add("hidden");
    });
  }

  modalOverlay.classList.remove("hidden");
};
