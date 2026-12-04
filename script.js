document.addEventListener("DOMContentLoaded", () => {
  const DOWNLOAD_LINKS = {
    windows: "https://github.com/DarkMC3381/project-lumi/releases/download/Release/Project.Lumi.exe",
    android: "https://github.com/DarkMC3381/project-lumi/releases/download/Release/Project.Lumi.apk"
  };

  Object.entries(DOWNLOAD_LINKS).forEach(([buttonId, url]) => {
    const button = document.getElementById(buttonId);
    if (!button || !url) return;

    button.addEventListener("click", (event) => {
      event.preventDefault();
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
});
