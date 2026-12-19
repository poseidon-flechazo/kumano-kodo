(() => {
  const packing = document.querySelector("[data-packing]");
  if (!packing) return;

  const boxes = [...packing.querySelectorAll('input[type="checkbox"]')];
  const progress = packing.querySelector("progress");
  const counter = packing.querySelector("[data-packing-count]");
  const storageMessage = packing.querySelector("[data-packing-storage]");
  const storagePrefix = "georgia-2026:packing:";

  function updateProgress() {
    const packed = boxes.filter(box => box.checked).length;
    progress.value = packed;
    counter.textContent = "已装包 " + packed + " / " + boxes.length;
  }

  function showStorageStatus(available) {
    storageMessage.hidden = false;
    storageMessage.textContent = available
      ? "勾选记录保存在当前浏览器。"
      : "当前浏览器无法保存勾选记录。";
  }

  try {
    for (const box of boxes) {
      box.checked = localStorage.getItem(storagePrefix + box.value) === "checked";
    }
    showStorageStatus(true);
  } catch {
    showStorageStatus(false);
  }

  for (const box of boxes) {
    box.addEventListener("change", () => {
      try {
        const key = storagePrefix + box.value;
        if (box.checked) localStorage.setItem(key, "checked");
        else localStorage.removeItem(key);
      } catch {
        showStorageStatus(false);
      }
      updateProgress();
    });
  }

  window.addEventListener("storage", event => {
    if (event.key === null) {
      for (const box of boxes) box.checked = false;
    } else if (event.key.startsWith(storagePrefix)) {
      const box = boxes.find(item => storagePrefix + item.value === event.key);
      if (box) box.checked = event.newValue === "checked";
    }
    updateProgress();
  });

  progress.max = boxes.length;
  updateProgress();
  packing.querySelector("[data-packing-progress]").hidden = false;
})();
