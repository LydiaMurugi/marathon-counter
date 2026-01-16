let count = 0
let countEl = document.getElementById("count-el")
let enrollEl = document.getElementById("enroll-el")
countEl.textContent = count

function increment() {
    count += 1
countEl.textContent = count
}
 function enroll() {
    let countStr = count + " - "
enrollEl.textContent += countStr
countEl.textContent = 0
count = 0
}
