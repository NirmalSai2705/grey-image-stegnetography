const imgInput = document.getElementById("imgInput");
const origCanvas = document.getElementById("origCanvas");
const grayCanvas = document.getElementById("grayCanvas");

const origCtx = origCanvas.getContext("2d");
const grayCtx = grayCanvas.getContext("2d");

// Load Image
imgInput.addEventListener("change", () => {
    const file = imgInput.files[0];
    if (!file) return;

    const img = new Image();

    img.onload = () => {
        origCanvas.width = grayCanvas.width = 128;
        origCanvas.height = grayCanvas.height = 128;

        // Original
        origCtx.drawImage(img, 0, 0, 128, 128);

        // Grayscale
        grayCtx.drawImage(img, 0, 0, 128, 128);
        let imgData = grayCtx.getImageData(0, 0, 128, 128);
        let px = imgData.data;

        for (let i = 0; i < px.length; i += 4) {
            let g = (px[i] + px[i+1] + px[i+2]) / 3;
            px[i] = px[i+1] = px[i+2] = g;
        }

        grayCtx.putImageData(imgData, 0, 0);
    };

    img.src = URL.createObjectURL(file);
});

// Hide Character
document.getElementById("hideBtn").onclick = () => {
    const ch = document.getElementById("charBox").value;
    if (ch.length !== 1) {
        alert("Enter one character only");
        return;
    }

    let bits = ch.charCodeAt(0).toString(2).padStart(8, "0");
    let imgData = grayCtx.getImageData(0, 0, 128, 128);
    let px = imgData.data;

    for (let i = 0; i < 8; i++) {
        px[i * 4] = (px[i * 4] & 254) | bits[i];
    }

    grayCtx.putImageData(imgData, 0, 0);
    alert("Character hidden");
};

// Reveal + Speak
document.getElementById("revealBtn").onclick = () => {
    let imgData = grayCtx.getImageData(0, 0, 128, 128);
    let px = imgData.data;

    let bits = "";
    for (let i = 0; i < 8; i++) {
        bits += (px[i * 4] & 1);
    }

    let ch = String.fromCharCode(parseInt(bits, 2));
    document.getElementById("resultChar").innerText = ch;

    let speech = new SpeechSynthesisUtterance(ch);
    speechSynthesis.speak(speech);
};
