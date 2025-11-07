const $btnKick = document.getElementById('btn-kick');
const $btnSpecial = document.getElementById('btn-special');
const $logs = document.getElementById('logs');

function generateLog(firstPerson, secondPerson, damage, remainingHP) {
    const { name: firstName } = firstPerson;
    const { name: secondName } = secondPerson;
    
    const randomIndex = Math.floor(Math.random() * logs.length);
    let log = logs[randomIndex];
    
    log = log.replace('[ПЕРСОНАЖ №2]', firstName);
    log = log.replace('[ПЕРСОНАЖ №1]', secondName);
    
    log += ` (Шкода: ${damage}, Залишилось HP: ${remainingHP})`;
    
    return log;
}

function renderHP() {
    this.renderHPLife();
    this.renderProgressbarHP();
    this.updateProgressbarColor();
}

function renderHPLife() {
    const { elHP, damageHP, defaultHP } = this;
    elHP.innerText = `${damageHP} / ${defaultHP}`;
}

function renderProgressbarHP() {
    const { elProgressbar, damageHP, defaultHP } = this;
    const hpPercent = damageHP / defaultHP * 100;
    elProgressbar.style.width = hpPercent + '%';
}

function updateProgressbarColor() {
    const { elProgressbar, damageHP, defaultHP } = this;
    const hpPercent = damageHP / defaultHP * 100;
    
    const { classList } = elProgressbar;
    
    classList.remove('low', 'critical');
    
    if (hpPercent <= 25) {
        classList.add('critical');
    } else if (hpPercent <= 50) {
        classList.add('low');
    }
}

function dealDamage(damage, attacker) {
    const { damageHP, name } = this;
    
    if (damageHP < damage) {
        this.damageHP = 0;
    } else {
        this.damageHP -= damage;
    }
    
    this.renderHP();
    
    if (attacker) {
        const log = generateLog(attacker, this, damage, this.damageHP);
        addLogToScreen(log);
    }
}

const character = {
    name: 'Pikachu',
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-character'),
    elProgressbar: document.getElementById('progressbar-character'),
    
    renderHP,
    renderHPLife,
    renderProgressbarHP,
    updateProgressbarColor,
    dealDamage
}

const enemy = {
    name: 'Charmander',
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-enemy'),
    elProgressbar: document.getElementById('progressbar-enemy'),
    
    renderHP,
    renderHPLife,
    renderProgressbarHP,
    updateProgressbarColor,
    dealDamage
}

function addLogToScreen(log) {
    const p = document.createElement('p');
    p.textContent = log;
    p.style.padding = '5px';
    p.style.margin = '2px 0';
    p.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
    p.style.borderRadius = '5px';
    
    $logs.insertBefore(p, $logs.firstChild);
}

$btnKick.addEventListener('click', function () {
    console.log('Thunder Jolt Attack');
    
    const [charDamage, enemyDamage] = [random(5, 15), random(15, 25)];
    
    character.dealDamage(charDamage, enemy);
    enemy.dealDamage(enemyDamage, character);
    
    checkWinner();
});

$btnSpecial.addEventListener('click', function () {
    console.log('Thunderbolt Special Attack');
    
    const [charDamage, enemyDamage] = [random(2, 10), random(25, 35)];
    
    character.dealDamage(charDamage, enemy);
    enemy.dealDamage(enemyDamage, character);
    
    checkWinner();
});

function init() {
    console.log('Start Game!');
    
    const { renderHP: renderCharHP } = character;
    const { renderHP: renderEnemyHP } = enemy;
    
    renderCharHP.call(character);
    renderEnemyHP.call(enemy);
}

function checkWinner() {
    const { damageHP: charHP, name: charName } = character;
    const { damageHP: enemyHP, name: enemyName } = enemy;
    
    if (charHP === 0 && enemyHP === 0) {
        alert('Нічия!');
        disableButtons();
    } else if (charHP === 0) {
        alert(`Бедный ${charName} проиграл бой`);
        disableButtons();
    } else if (enemyHP === 0) {
        alert(`Бедный ${enemyName} проиграл бой`);
        disableButtons();
    }
}

function disableButtons() {
    const buttons = [$btnKick, $btnSpecial];
    buttons.forEach(btn => {
        btn.disabled = true;
    });
}

function random(min, max) {
    return Math.ceil(Math.random() * (max - min) + min);
}

init();