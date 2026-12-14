const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const textInput = document.getElementById("textInput");
const textColor = document.getElementById("textColor");
const textSize = document.getElementById("textSize");
const bgColor = document.getElementById("bgColor");
const upload = document.getElementById("upload");
const size = document.getElementById("size");

let designText = "";
let uploadedImage = null;

function renderDesign() {

    ctx.fillStyle = bgColor.value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (uploadedImage) {
        const scale = Math.min(
            canvas.width / uploadedImage.width,
            canvas.height / uploadedImage.height
        );

        const w = uploadedImage.width * scale;
        const h = uploadedImage.height * scale;

        ctx.drawImage(
            uploadedImage,
            (canvas.width - w) / 2,
            (canvas.height - h) / 2,
            w,
            h
        );
    }

    if (designText) {
        ctx.fillStyle = textColor.value;
        ctx.font = bold ${textSize.value}px Arial;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.shadowColor = "rgba(0,0,0,0.4)";
        ctx.shadowBlur = 3;

        ctx.fillText(
            designText,
            canvas.width / 2,
            canvas.height / 2
        );

        ctx.shadowBlur = 0;
    }
}

function addText() {
    designText = textInput.value;
    renderDesign();
}

bgColor.addEventListener("input", renderDesign);
textColor.addEventListener("input", renderDesign);
textSize.addEventListener("input", renderDesign);

upload.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {
        const img = new Image();

        img.onload = function() {
            uploadedImage = img;
            renderDesign();
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
});

size.addEventListener("change", function() {

    if (size.value === "instagram") {
        canvas.width = 500;
        canvas.height = 500;
    }

    else if (size.value === "poster") {
        canvas.width = 400;
        canvas.height = 560;
    }

    else if (size.value === "story") {
        canvas.width = 400;
        canvas.height = 710;
    }

    renderDesign();
});

function downloadDesign() {

    const link = document.createElement("a");

    link.download = "CharX-Design.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
}

function resetDesign() {

    designText = "";
    uploadedImage = null;

    textInput.value = "";
    upload.value = "";

    bgColor.value = "#6c3b9b";
    textColor.value = "#ffffff";
    textSize.value = 35;
    size.value = "instagram";

    canvas.width = 500;
    canvas.height = 500;

    renderDesign();
}

renderDesign();