const verificationForm = document.getElementById("verificationForm");

if (verificationForm) {
  verificationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstNameInput = document.getElementById("firstName");
    const dogNameInput = document.getElementById("dogName");

    const firstName = firstNameInput.value.trim().toLowerCase();
    const dogName = dogNameInput.value.trim().toLowerCase();

    const isAllowed = firstName === "aanchal" && dogName === "beni";

    if (!isAllowed) {
      window.alert("GO AWAY I DIDNT MAKE THIS FOR YOU");
      return;
    }

    window.location.href = "welcome.html";
  });
}

const pictureModal = document.getElementById("pictureModal");

if (pictureModal) {
  const modalText = document.getElementById("modalText");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const pictureTiles = document.querySelectorAll(".photo-tile");

  const closeModal = () => pictureModal.classList.add("hidden");

  pictureTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      modalText.textContent = tile.dataset.caption || "";
      pictureModal.classList.remove("hidden");
    });
  });

  closeModalBtn.addEventListener("click", closeModal);

  pictureModal.addEventListener("click", (event) => {
    if (event.target === pictureModal) {
      closeModal();
    }
  });
}

const spoilerToggleBtn = document.getElementById("spoilerToggleBtn");
const giftSpoilerText = document.getElementById("giftSpoilerText");

if (spoilerToggleBtn && giftSpoilerText) {
  spoilerToggleBtn.addEventListener("click", () => {
    const isHidden = giftSpoilerText.classList.contains("hidden");
    giftSpoilerText.classList.toggle("hidden");
    spoilerToggleBtn.textContent = isHidden ? "Hide Spoiler" : "View Spoiler";
  });
}
