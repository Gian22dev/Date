const today = new Date()
let dateText = document.getElementById("dateText")
dateText.textContent = `${today.getDay()} / ${today.getMonth() + 1} / ${today.getFullYear()}`