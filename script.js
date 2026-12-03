
const htmlFile = document.getElementById("htmlFile");
const appName = document.getElementById("appName");
const buildBtn = document.getElementById("buildBtn");
const status = document.getElementById("status");

buildBtn.addEventListener("click", function () {

    const file = htmlFile.files[0];
    const name = appName.value.trim();

    if (!file) {
        status.textContent = "Please select an HTML file!";
        return;
    }

    if (!name) {
        status.textContent = "Please enter your App Name!";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        status.textContent = "HTML file loaded successfully!";

        console.log("App Name:", name);
        console.log("HTML Content:", reader.result);
    };

    reader.readAsText(file);
});

const previewFrame = document.getElementById("previewFrame");

htmlFile.addEventListener("change", function () {

    const file = htmlFile.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        previewFrame.srcdoc = reader.result;

        status.textContent = "Website Preview Loaded Successfully!";
    };

    reader.readAsText(file);

});
