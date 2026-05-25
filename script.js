let userScore = 0;
let compScore = 0;
let drawScore = 0;

function play(userChoice) {
    const choices = ['камень', 'ножницы', 'бумага'];
    const compChoice = choices[Math.floor(Math.random() * 3)];
    
    const resultDiv = document.getElementById('result-display');
    const animBox = document.getElementById('comp-choice-anim');
    const animImg = document.getElementById('comp-anim-img');
    const userCard = document.getElementById(`btn-${userChoice}`);

    const fileName = compChoice.charAt(0).toUpperCase() + compChoice.slice(1) + ".png";
    animImg.src = fileName;

    animBox.animate([
        { bottom: '-400px' }, 
        { bottom: '20px' }
    ], { duration: 500, fill: 'forwards', easing: 'ease-out' });

    document.querySelectorAll('.choice-card').forEach(card => card.classList.remove('shake'));

    if (userChoice === compChoice) {
        drawScore++;
        resultDiv.innerText = `НИЧЬЯ! ОБА ВЫБРАЛИ ${userChoice.toUpperCase()}`;
        resultDiv.style.color = "#fff";
    } else if (
        (userChoice === 'камень' && compChoice === 'ножницы') ||
        (userChoice === 'ножницы' && compChoice === 'бумага') ||
        (userChoice === 'бумага' && compChoice === 'камень')
    ) {
        userScore++;
        resultDiv.innerText = `ПОБЕДА! ${userChoice.toUpperCase()} БЬЕТ ${compChoice.toUpperCase()}`;
        resultDiv.style.color = "#00ff88"; 
    } else {
        compScore++;
        resultDiv.innerText = `ПРОИГРЫШ! ${compChoice.toUpperCase()} БЬЕТ ${userChoice.toUpperCase()}`;
        resultDiv.style.color = "#ff0055"; 
        userCard.classList.add('shake');
    }

    document.getElementById('user-score').innerText = userScore;
    document.getElementById('comp-score').innerText = compScore;
    document.getElementById('draw-score').innerText = drawScore;
}

function resetGame() {
    userScore = 0;
    compScore = 0;
    drawScore = 0;
    document.getElementById('user-score').innerText = 0;
    document.getElementById('comp-score').innerText = 0;
    document.getElementById('draw-score').innerText = 0;
    document.getElementById('result-display').innerText = "Счет обнулен! Ваш ход?";
    document.getElementById('result-display').style.color = "#fff";
}

function showBotAnim(choice, label = "ВЫБОР БОТА:") {
    const animBox = document.getElementById('comp-choice-anim');
    const animImg = document.getElementById('comp-anim-img');
    document.getElementById('anim-label').innerText = label;
    
    const fileName = choice.charAt(0).toUpperCase() + choice.slice(1) + ".png";
    animImg.src = fileName;

    animBox.animate([
        { bottom: '-400px' }, 
        { bottom: '20px' }
    ], { duration: 500, fill: 'forwards', easing: 'ease-out' });

    setTimeout(() => {
        animBox.animate([
            { bottom: '20px' }, 
            { bottom: '-400px' }
        ], { duration: 500, fill: 'forwards', easing: 'ease-in' });
    }, 3000);
}
