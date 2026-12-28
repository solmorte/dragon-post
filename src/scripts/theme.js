const themeControls = document.querySelectorAll("eu-segmented-control.theme-control");
const savedTheme = localStorage.getItem("theme");
const theme = savedTheme === "light" ? "light" : "dark";

document.documentElement.dataset.theme = theme;

themeControls.forEach((control) => {
    control.setAttribute("value", theme);
    control.addEventListener("eu-change", (event) => {
        const selectedTheme = event.detail.value;
        document.documentElement.dataset.theme = selectedTheme;
        localStorage.setItem("theme", selectedTheme);

        themeControls.forEach((otherControl) => {
            otherControl.setAttribute("value", selectedTheme);
        });
    });
});
