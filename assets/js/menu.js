const appMenu = document.querySelector(".app-menu");

document.addEventListener("click", (event) => {
  if (!appMenu.contains(event.target) || event.target.closest("a")) {
    appMenu.open = false;
  }
});

document.addEventListener("focusin", (event) => {
  if (!appMenu.contains(event.target)) appMenu.open = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && appMenu.open) {
    appMenu.open = false;
    appMenu.querySelector("summary").focus();
  }
});
