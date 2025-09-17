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
    
    // Reset to default width to measure properly
    input.style.width = "60px";
    
    // Create a temporary span to measure text width
    const span = document.createElement("span");
    span.style.visibility = "hidden";
    span.style.position = "absolute";
    span.style.fontSize = "35px"; // Match input font size
    span.style.fontWeight = "bolder"; // Match input font weight
    span.style.fontFamily = getComputedStyle(input).fontFamily;
    span.textContent = input.value || "0";
    
    document.body.appendChild(span);
    
    // Calculate new width (add padding for better appearance)
    const newWidth = Math.max(60, span.offsetWidth + 20);
    input.style.width = newWidth + "px";
    
    document.body.removeChild(span);
}

// Add event listeners
document.addEventListener("DOMContentLoaded", function() {
    const input = document.getElementById("input-el");
    input.addEventListener("input", resizeInput);
    
    // Initialize with default size
    resizeInput();
});



