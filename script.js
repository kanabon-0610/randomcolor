const genBtn = document.querySelector("#gen-btn");
const colorArea = document.querySelector("#color-area");
const colorCode = document.querySelector("#color-code");
const rgb = document.querySelector("#rgb");
const copyBtn = document.querySelector("#copy-btn");
const copyMessage = document.querySelector("#copy-message");
const hsl = document.querySelector("#hsl");
const hsv = document.querySelector("#hsv");

let currentHex = "#e0e0e0";
genBtn.addEventListener("click", () => {
  // RGBとHEXを生成し表示
  const RGBred = Math.floor(Math.random() * 256);
  const redHexCode = RGBred.toString(16).padStart(2, "0");

  const RGBgreen = Math.floor(Math.random() * 256);
  const greenHexCode = RGBgreen.toString(16).padStart(2, "0");

  const RGBblue = Math.floor(Math.random() * 256);
  const blueHexCode = RGBblue.toString(16).padStart(2, "0");

  currentHex = `#${redHexCode}${greenHexCode}${blueHexCode}`;

  colorArea.style.backgroundColor = currentHex;

  colorCode.textContent = `カラーコード : ${currentHex}`;
  rgb.textContent = `RGB (${RGBred}, ${RGBgreen}, ${RGBblue})`;

  // RGB → HSL変換
  // h
  const RGBmax = Math.max(RGBred, RGBgreen, RGBblue);
  const RGBmin = Math.min(RGBred, RGBgreen, RGBblue);

  let h = 0;
  let hslS = 0;
  let hsvS = 0;
  let l = 0;
  let v = 0;

  if (RGBred === RGBgreen && RGBgreen === RGBblue) {
    h = 0;
  } else if (RGBmax === RGBred) {
    h = 60 * ((RGBgreen - RGBblue) / (RGBmax - RGBmin));
  } else if (RGBmax === RGBgreen) {
    h = 60 * ((RGBblue - RGBred) / (RGBmax - RGBmin)) + 120;
  } else if (RGBmax === RGBblue) {
    h = 60 * ((RGBred - RGBgreen) / (RGBmax - RGBmin)) + 240;
  }
  if (h < 0) {
    h += 360;
  }

  // l
  l = (RGBmax + RGBmin) / 2;

  // s
  if (RGBmax === RGBmin) {
    hslS = 0;
  } else if (RGBmax + RGBmin <= 255) {
    hslS = (RGBmax - RGBmin) / (RGBmax + RGBmin);
  } else {
    hslS = (RGBmax - RGBmin) / (510 - (RGBmax + RGBmin));
  }

  // RGB → HSV変換
  // s
  if (RGBmax === 0) {
    hsvS = 0;
  } else {
    hsvS = (RGBmax - RGBmin) / RGBmax;
  }

  // v
  v = RGBmax;

  // 表示
  hsv.textContent = `HSV (${Math.round(h)}°, ${Math.round(hsvS * 100)}%, ${Math.round((v / 255) * 100)}%)`;
  hsl.textContent = `HSL (${Math.round(h)}°, ${Math.round(hslS * 100)}%, ${Math.round((l / 255) * 100)}%)`;
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(currentHex);

  copyMessage.textContent = "コピーしました";
  setTimeout(() => {
    copyMessage.textContent = "";
  }, 1000);
});
