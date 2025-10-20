/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")
const inputTxt = document.getElementById("input-txt")
const lengthResult = document.getElementById("lenght-result")
const volumeResult = document.getElementById("volume-result")
const massResult = document.getElementById("mass-result")

convertBtn.addEventListener("click", function(){
    const input = Number(inputTxt.value)
    let feet = input * 3.281 
    feet = feet.toFixed(3)
    let meter = input / 3.281
    meter = meter.toFixed(3)
    let gallon = input * 0.264
    gallon = gallon.toFixed(3)
    let liter = input / 0.264
    liter = liter.toFixed(3)
    let pound = input * 2.204
    pound = pound.toFixed(3)
    let kilogram = input / 2.204
    kilogram = kilogram.toFixed(3)
    lengthResult.textContent = `${input} meters = ${feet} feet | ${input} feet = ${meter} meters`
    volumeResult.textContent = `${input} liter = ${gallon} gallon | ${input} gallon = ${liter} liter`
    massResult.textContent = `${input} kilos = ${pound} poundd | ${input} poundd = ${kilogram} kilos`
})