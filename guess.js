const display = document.querySelector('.display')
const winner = document.querySelector('.win_loss')
const real_num = Math.floor(Math.random() * 100)
const button = document.querySelector('.guess')
console.log(real_num)
button.addEventListener('click', () => {
    const num = document.querySelector('.number')
    if ( isNaN(num.value)) {
        winner.value = "напиши число"
        winner.style.color = "black"    
    }   else if (parseInt(num.value)<1 || parseInt(num.value) >99) {
        winner.value = "число от 1 до 99!!"
        winner.style.color = "black"
    }   else if (parseInt(num.value) === real_num) {
        winner.value = "Победа"
        winner.style.color="green"
        button.disabled = true
        num.disabled = true
    }   else if (parseInt(num.value) < real_num) {
        winner.value = "бери больше"
        winner.style.color="orange"
    }   else if (parseInt(num.value) > real_num) {
        winner.value="бери меньше"
        winner.style.color = "red"
    }
})
