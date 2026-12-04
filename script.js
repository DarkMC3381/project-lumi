const DOWNLOADS = {
    android: {
      url: 'downloadable_content/Project Lumi.apk',
      filename: 'Project Lumi.apk'
    },
    windows: {
      url: 'downloadable_content/Project Lumi.exe',
      filename: 'Project Lumi.exe'
    }
  };

  function triggerFileDownload(url, filename) {
    const link = document.createElement('a');
    link.href = encodeURI(url);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  Object.entries(DOWNLOADS).forEach(([id, file]) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      triggerFileDownload(file.url, file.filename);
    });
  });