const today = new Date()
let dateText = document.getElementById("dateText")
dateText.textContent = `${today.getDate()} / ${today.getMonth() + 1} / ${today.getFullYear()}`