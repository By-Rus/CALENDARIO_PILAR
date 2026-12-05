(function registerPetIllustrations() {
  const palettes = [
    { fur: "#c58a56", light: "#f5dfc2", shadow: "#875b3d", background: "#f6e5cf" },
    { fur: "#59534f", light: "#ddd2c5", shadow: "#343130", background: "#e8e0d8" },
    { fur: "#e7cda0", light: "#fff1d2", shadow: "#aa8456", background: "#f4e8d1" },
    { fur: "#a9a9a4", light: "#eeeeeb", shadow: "#70706c", background: "#e8e9e5" },
    { fur: "#d68b78", light: "#ffe2d6", shadow: "#95584e", background: "#f7e1d8" },
    { fur: "#8c6b55", light: "#e8d0b8", shadow: "#5b4538", background: "#eee0d0" },
    { fur: "#d3b447", light: "#fff0a5", shadow: "#8f762e", background: "#f6edc9" },
    { fur: "#353b49", light: "#cbd2df", shadow: "#20242e", background: "#e1e5ed" },
  ];

  function create(kind) {
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    const ears = kind === "gato"
      ? `<path d="M57 104 66 40 111 78 129 78 174 40 183 104Z" fill="${palette.fur}"/><path d="m70 82 5-27 21 20m49 0 21-20 5 27" fill="${palette.light}"/>`
      : `<path d="M69 91C34 71 30 117 57 151c15 17 31 8 37-8m77-52c35-20 39 26 12 60-15 17-31 8-37-8" fill="${palette.shadow}"/>`;
    const whiskers = kind === "gato"
      ? `<path d="m91 145-38-8m39 16-40 5m97-13 38-8m-38 16 40 5" fill="none" stroke="${palette.shadow}" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M78 188c12 11 52 15 84 0" fill="none" stroke="${palette.shadow}" stroke-width="8" stroke-linecap="round"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" rx="28" fill="${palette.background}"/><circle cx="120" cy="122" r="73" fill="${palette.fur}"/>${ears}<ellipse cx="93" cy="119" rx="7" ry="10" fill="${palette.shadow}"/><ellipse cx="147" cy="119" rx="7" ry="10" fill="${palette.shadow}"/><ellipse cx="120" cy="148" rx="27" ry="20" fill="${palette.light}"/><path d="m111 140 9-7 9 7-9 8Z" fill="${palette.shadow}"/><path d="M120 148c-2 10-12 12-17 8m17-8c2 10 12 12 17 8" fill="none" stroke="${palette.shadow}" stroke-width="4" stroke-linecap="round"/>${whiskers}<circle cx="90" cy="150" r="3" fill="${palette.shadow}" opacity=".45"/><circle cx="150" cy="150" r="3" fill="${palette.shadow}" opacity=".45"/></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  window.petIllustrations = { create };
}());
