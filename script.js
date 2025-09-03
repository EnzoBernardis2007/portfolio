document.documentElement.classList.toggle(
    "dark",
    localStorage.theme === "dark" ||
    (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
);

const html = document.documentElement;
document.getElementById('toggle').addEventListener('click', () => {
    const on = !html.classList.contains('dark');
    html.classList.toggle('dark', on);
    localStorage.theme = on ? 'dark' : 'light';
});