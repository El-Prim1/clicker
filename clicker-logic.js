const monster = document.getElementById('monster')
const hpValue = document.getElementById('hp')
const money = document.getElementById('money')
const healthRow = document.getElementById('hpRow')
const restartBtn = document.getElementById('restartBtn')

window.addEventListener('resize', () => {
    location.reload()
})

const originalHealthRowWidth = parseFloat(getComputedStyle(healthRow).width)

function hpAndCoinsChanges(plusCoin, substractHp) {
    const healthPoint = Number(hpValue.textContent);
    const vage = Number(money.textContent)
    let result = healthPoint - substractHp;

    if (result < 0) {
        result = 0
    }

    if (result < healthPoint) {
        const newVage = vage + plusCoin
        money.textContent = newVage
        healthWidthSubstraction(substractHp)
    }

    hpValue.textContent = result;
}

function healthWidthSubstraction(constant) {
    const currentRowWidth = parseFloat(getComputedStyle(healthRow).width);
    const newHealthRowWidth = currentRowWidth - constant * (currentRowWidth / +(hpValue.textContent));
    const newHealthRowWidthInPercants = newHealthRowWidth / originalHealthRowWidth * 100;
    if (newHealthRowWidth <= 0) {
        healthRow.style.width = '0px';
    } else {
        healthRow.style.width = `${newHealthRowWidthInPercants}%`;
    };
    sessionStorage.setItem('healthRow', healthRow.style.width)
}

monster.addEventListener('click', () => {
    monster.style.transform = 'translate(-2px,-2px)'
    setTimeout(() => {
        monster.style.transform = 'translate(0px,0px)'
    }, 100)

    if (sessionStorage.getItem('bool1') !== null && sessionStorage.getItem('bool2') !== null) {
        hpAndCoinsChanges(2, 2)
    } else if (sessionStorage.getItem('bool1') !== null) {
        hpAndCoinsChanges(1, 2)
    } else if (sessionStorage.getItem('bool2') !== null) {
        hpAndCoinsChanges(2, 1)
    } else if (sessionStorage.getItem('bool1') === null && sessionStorage.getItem('bool2') === null) {
        hpAndCoinsChanges(1, 1)
    }

    sessionStorage.setItem("monsterPic", monster.src)
    sessionStorage.setItem('coins', money.textContent)
    sessionStorage.setItem('hp', hpValue.textContent)

    if (+(hpValue.textContent) <= 0) {
        location.reload()
    }
});

restartBtn.onclick = function () {
    sessionStorage.clear()
    location.reload()
}

window.onload = function () {
    if (sessionStorage.getItem('coins') !== null) {
        const savedCoins = sessionStorage.getItem('coins')
        money.textContent = savedCoins
    }
    if (this.sessionStorage.getItem('hp') !== null) {
        const savedHp = this.sessionStorage.getItem('hp')
        hpValue.textContent = savedHp
    }

    if (this.sessionStorage.getItem('healthRow') !== null) {
        const savedHealthRow = this.sessionStorage.getItem('healthRow')
        healthRow.style.width = savedHealthRow
    }
    if (this.sessionStorage.getItem('monsterPic') !== null) {
        const savedMonsterPic = this.sessionStorage.getItem('monsterPic')
        if (savedMonsterPic.includes('monster_1') && hpValue.textContent === '0') {
            monster.src = 'monster_2.png';
            hpValue.textContent = 15;
            healthRow.style.width = '100%';
        } else if (savedMonsterPic.includes('monster_2') && hpValue.textContent === '0') {
            monster.src = 'monster_3.png';
            hpValue.textContent = 20;
            healthRow.style.width = '100%';
        } else if (savedMonsterPic.includes('monster_3') && hpValue.textContent === '0') {
            const finalText = document.createElement("div")
            finalText.classList = "finalText";
            finalText.textContent = `All monaters defeated\n You won!🥳`
            monster.replaceWith(finalText)
        } else {
            monster.src = savedMonsterPic;
        }
    }
}