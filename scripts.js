const loremText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;


const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const output = document.getElementById("ipsum");
const numberInput = document.getElementById("Paragraphs");

generateBtn.addEventListener("click", () => {
    let amount = parseInt(numberInput.value);

    if (!amount || amount < 1) {
        alert("Please enter a valid number greater than 0."); 
       }

    const type = document.querySelector('input[name="type"]:checked').value;

    if (type === "paragraphs") {
        generateParagraphs(amount);
    } else {
        generateWords(amount);
    }
});

function generateParagraphs(num) {
    let result = "";

    for (let i = 0; i < num; i++) {
        result += loremText + "\n\n";
    }

    output.value = result.trim();
}

function generateWords(num) {
    const wordsArray = loremText.split(" ");
    let result = "";

    for (let i = 0; i < num; i++) {
        result += wordsArray[i % wordsArray.length] + " ";
    }

    output.value = result.trim();
}

copyBtn.addEventListener("click", function () {

    if (output.value.trim() === "") return;

    navigator.clipboard.writeText(output.value);
    copyBtn.textContent = "Copied";
    copyBtn.disabled = true;

    setTimeout(() => {
        copyBtn.textContent = "Copy to Clipboard";
        copyBtn.disabled = false;
    }, 2000);
});