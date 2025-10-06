/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("input-el")
const btnEl = document.getElementById("btn-el")
const lthEl = document.getElementById("lth-el")
const volEl = document.getElementById("vol-el")
const massEl = document.getElementById("mass-el")

btnEl.addEventListener('click',function convert(num) {
    num = Number(inputEl.value)
    console.log(num)
    
    lenghtFt =  (num*3.281).toFixed(3)
    lenghtMt =  (num/3.281).toFixed(3)

    volumeLt =  (num/0.264).toFixed(3)
    volumeGl =  (num*0.264).toFixed(3)
    
    massKg =  (num/2.204).toFixed(3)
    massLb =  (num*2.204).toFixed(3)

    lthEl.innerHTML = `${num} meters = ${lenghtFt} feet | ${num} feet = ${lenghtMt} meters`
    volEl.innerHTML = `${num} liters = ${volumeGl} gallons | ${num} gallons = ${volumeLt} liters`
    massEl.innerHTML = `${num} kilos = ${massLb} pounds | ${num} pounds = ${massKg} kilos`
})

// Add this function to resize the input field based on content
function resizeInput() {
    const input = document.getElementById("input-el");

    // Ensure box-sizing so padding/border don't cause overflow
    input.style.boxSizing = "border-box";

    // Reset to default width to measure properly
    input.style.width = "60px";

    // Create a temporary span to measure text width. Use computed font styles
    // so the measurement matches the input's rendered size.
    const span = document.createElement("span");
    span.style.visibility = "hidden";
    span.style.position = "absolute";
    span.style.whiteSpace = "pre";
    const inputStyles = getComputedStyle(input);
    span.style.fontSize = inputStyles.fontSize;
    span.style.fontWeight = inputStyles.fontWeight;
    span.style.fontFamily = inputStyles.fontFamily;
    span.textContent = input.value || "0";

    document.body.appendChild(span);

    // Desired width based on content (+padding buffer)
    const contentWidth = Math.max(60, span.offsetWidth + 20);

    // Find available width in the input's offset parent (falls back to body)
    const container = input.offsetParent || document.body;
    // Leave a small buffer so the input doesn't touch the container edge
    const buffer = 20;
    const maxAllowed = Math.max(60, container.clientWidth - buffer);

    // Final width is clamped between minimum and available space
    const finalWidth = Math.min(contentWidth, maxAllowed);
    input.style.width = finalWidth + "px";

    document.body.removeChild(span);
}

// Add event listeners
document.addEventListener("DOMContentLoaded", function() {
    const input = document.getElementById("input-el");
    input.addEventListener("input", resizeInput);
    
    // Initialize with default size
    resizeInput();
});



