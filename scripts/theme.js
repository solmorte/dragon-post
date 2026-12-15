const themeControl = document.getElementById("themeControl");

themeControl.addEventListener("eu-change", (e) => {
    document.documentElement.dataset.theme = e.detail.value;
    localStorage.setItem("theme", e.detail.value);
});

document.addEventListener("DOMContentLoaded", () => {
    themeControl.value = localStorage.getItem("theme");
});