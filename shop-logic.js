const coins = document.getElementById('coinsFromClicker')

window.onload = function () {
    if (this.sessionStorage.getItem('coins') !== null) {
        const savedCoins = this.sessionStorage.getItem('coins')
        coins.textContent = savedCoins
    }

    if (this.sessionStorage.getItem('bool1') !== null) {
        const bool1 = this.sessionStorage.getItem('bool1')
        if (bool1 === 'true') {
            improvement1.style.pointerEvents = 'none'
            equal1.style.color = 'grey'
            improvement1.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool2') !== null) {
        const bool2 = this.sessionStorage.getItem('bool2')
        if (bool2 === 'true') {
            improvement2.style.pointerEvents = 'none'
            equal2.style.color = 'grey'
            improvement2.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool3') !== null) {
        const bool3 = this.sessionStorage.getItem('bool3')
        if (bool3 === 'true') {
            improvement3.style.pointerEvents = 'none'
            equal3.style.color = 'grey'
            improvement3.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool4') !== null) {
        const bool4 = this.sessionStorage.getItem('bool4')
        if (bool4 === 'true') {
            improvement4.style.pointerEvents = 'none'
            equal4.style.color = 'grey'
            improvement4.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool5') !== null) {
        const bool5 = this.sessionStorage.getItem('bool5')
        if (bool5 === 'true') {
            improvement5.style.pointerEvents = 'none'
            equal5.style.color = 'grey'
            improvement5.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool6') !== null) {
        const bool6 = this.sessionStorage.getItem('bool6')
        if (bool6 === 'true') {
            improvement6.style.pointerEvents = 'none'
            equal6.style.color = 'grey'
            improvement6.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool7') !== null) {
        const bool7 = this.sessionStorage.getItem('bool7')
        if (bool7 === 'true') {
            improvement7.style.pointerEvents = 'none'
            equal7.style.color = 'grey'
            improvement7.style.textDecoration = 'line-through'
        }
    }
    if (this.sessionStorage.getItem('bool8') !== null) {
        const bool8 = this.sessionStorage.getItem('bool8')
        if (bool8 === 'true') {
            improvement8.style.pointerEvents = 'none'
            equal8.style.color = 'grey'
            improvement8.style.textDecoration = 'line-through'
        }
    }
}

const improvement = document.querySelectorAll('.improvement')
improvement.forEach((element) => {
    element.addEventListener('click', () => {
        if (element.id === 'imp1') {
            coinsSubtraction(price1, imp1, improvement1, equal1)
        }
        if (element.id === 'imp2') {
            coinsSubtraction(price2, imp2, improvement2, equal2)
        }
        // if (element.id === 'imp3') {
        //     coinsSubtraction(price3, imp3, improvement3, equal3)
        // }
        // if (element.id === 'imp4') {
        //     coinsSubtraction(price4, imp4, improvement4, equal4)
        // }
        // if (element.id === 'imp5') {
        //     coinsSubtraction(price5, imp5, improvement5, equal5)
        // }
        // if (element.id === 'imp6') {
        //     coinsSubtraction(price6, imp6, improvement6, equal6)
        // }
        // if (element.id === 'imp7') {
        //     coinsSubtraction(price7, imp7, improvement7, equal7)
        // }
        // if (element.id === 'imp8') {
        //     coinsSubtraction(price8, imp8, improvement8, equal8)
        // }

    })
})


const improvement1 = document.getElementById('imp1')
const improvement2 = document.getElementById('imp2')
const improvement3 = document.getElementById('imp3')
const improvement4 = document.getElementById('imp4')
const improvement5 = document.getElementById('imp5')
const improvement6 = document.getElementById('imp6')
const improvement7 = document.getElementById('imp7')
const improvement8 = document.getElementById('imp8')

const imp1 = "Улучшение 1"
const imp2 = "Улучшение 2"
const imp3 = "Улучшение 3"
const imp4 = "Улучшение 4"
const imp5 = "Улучшение 5"
const imp6 = "Улучшение 6"
const imp7 = "Улучшение 7"
const imp8 = "Улучшение 8"

const price1 = document.getElementById('price1')
const price2 = document.getElementById('price2')
const price3 = document.getElementById('price3')
const price4 = document.getElementById('price4')
const price5 = document.getElementById('price5')
const price6 = document.getElementById('price6')
const price7 = document.getElementById('price7')
const price8 = document.getElementById('price8')

const equal1 = document.getElementById('equal1')
const equal2 = document.getElementById('equal2')
const equal3 = document.getElementById('equal3')
const equal4 = document.getElementById('equal4')
const equal5 = document.getElementById('equal5')
const equal6 = document.getElementById('equal6')
const equal7 = document.getElementById('equal7')
const equal8 = document.getElementById('equal8')

function coinsSubtraction(price, imp, improvement, equal) {
    if (+(coins.textContent) >= +(price.textContent)) {
        let bought = false
        const question = confirm(`Вы уверены, что хотите приобрести ${imp} ?`)
        if (question === true) {
            bought = true
            coins.textContent = +(coins.textContent) - +(price.textContent)
            sessionStorage.setItem('coins', coins.textContent)
            improvement.style.pointerEvents = 'none'
            equal.style.color = 'grey'
            improvement.style.textDecoration = 'line-through'
            if (improvement.id === 'imp1') {
                sessionStorage.setItem('bool1', bought)
            }
            if (improvement.id === 'imp2') {
                sessionStorage.setItem('bool2', bought)
            }
            if (improvement.id === 'imp3') {
                sessionStorage.setItem('bool3', bought)
            }
            if (improvement.id === 'imp4') {
                sessionStorage.setItem('bool4', bought)
            }
            if (improvement.id === 'imp5') {
                sessionStorage.setItem('bool5', bought)
            }
            if (improvement.id === 'imp6') {
                sessionStorage.setItem('bool6', bought)
            }
            if (improvement.id === 'imp7') {
                sessionStorage.setItem('bool7', bought)
            }
            if (improvement.id === 'imp8') {
                sessionStorage.setItem('bool8', bought)
            }
        }
    } else {
        alert("Недостаточно монет!")
    }
}