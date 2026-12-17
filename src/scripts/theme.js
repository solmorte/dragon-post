const themeControl = document.getElementById("themeControl");

if (themeControl) {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        themeControl.value = savedTheme;
        document.documentElement.dataset.theme = savedTheme;
    }

    themeControl.addEventListener("eu-change", (e) => {
        document.documentElement.dataset.theme = e.detail.value;
        localStorage.setItem("theme", e.detail.value);
    });
}
