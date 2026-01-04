const display = document.getElementById('password-display');
const slider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const strengthBar = document.getElementById('strength-bar');

const keys = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    number: "0123456789",
    symbol: "!@#$%^&*()_+~`|}{[]:;?><,./-="
};

slider.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
    generatePassword(); // Live update
});

function generatePassword() {
    let charset = "";
    if(document.getElementById('uppercase').checked) charset += keys.upper;
    if(document.getElementById('lowercase').checked) charset += keys.lower;
    if(document.getElementById('numbers').checked) charset += keys.number;
    if(document.getElementById('symbols').checked) charset += keys.symbol;

    if(charset === "") {
        display.value = "Select Options";
        updateStrength(0);
        return;
    }

    let password = "";
    for(let i = 0; i < slider.value; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    display.value = password;
    updateStrength(password.length);
}

function updateStrength(len) {
    let width = (len / 32) * 100;
    strengthBar.style.width = width + "%";
    
    if(len < 10) strengthBar.style.background = "#ff4d4d";
    else if(len < 18) strengthBar.style.background = "#ffd700";
    else strengthBar.style.background = "#00f2fe";
}

copyBtn.addEventListener('click', () => {
    if(!display.value || display.value === "Select Options") return;
    navigator.clipboard.writeText(display.value);
    
    const toast = document.getElementById('toast');
    toast.style.visibility = "visible";
    setTimeout(() => { toast.style.visibility = "hidden"; }, 2000);
});

// Run once on load
generateBtn.addEventListener('click', generatePassword);
window.onload = generatePassword;