let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
}

updateScoreElement()

/* if (!score) {
    score = {
        wins: 0,
        losses: 0,
        ties: 0
    }
} */

let isAutoPlaying = false
let intervalId

let autoplayButton = document.querySelector('.js-autoplay-button')

autoplayButton.addEventListener('click', () => {
    autoplay()
})

function autoplay() {
    if (!isAutoPlaying) {
        intervalId = setInterval(() => {
            const playerMove = pickComputerMove()
            playGame(playerMove)
        }, 1000)

        isAutoPlaying = true
        document.querySelector('.auto-play-button').innerHTML = 'Stop Playing'
    } else {
        clearInterval(intervalId)
        isAutoPlaying = false
        document.querySelector('.auto-play-button').innerHTML = 'Auto Play'
    }
}

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        autoplay()
    }
})


document.querySelector('.js-rock-button').addEventListener('click', () => {
    playGame('rock')
})

document.querySelector('.js-paper-button').addEventListener('click', () => {
    playGame('paper')
})

document.querySelector('.js-scissors-button').addEventListener('click', () => {
    playGame('scissors')
})

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        playGame('rock')
    } else if (event.key === 'p') {
        playGame('paper')
    } else if (event.key === 's') {
        playGame ('scissors')
    }
})

function playGame(playerMove) {
    let computerMove = pickComputerMove()
    let result = ''

    console.log(computerMove)

    if (playerMove === 'rock') {
        if (computerMove === 'rock') {
            result = 'Tie!'
        } else if (computerMove === 'paper') {
            result = 'You lose!'
        } else {
            result = 'You win!'
        }
    }

    if (playerMove === 'paper') {
        if (computerMove === 'rock') {
            result = 'You win!'
        } else if (computerMove === 'paper') {
            result = 'Tie!'
        } else {
            result = 'You lose!'
        }
    }

    if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
            result = 'You lose!'
        } else if (computerMove === 'paper') {
            result = 'You win!'
        } else {
            result = 'Tie!'
        }
    }

    if (result === 'You win!') {
        score.wins++
    } else if (result === 'You lose!') {
        score.losses++
    } else {
        score.ties++
    }

    localStorage.setItem('score', JSON.stringify(score))

    updateScoreElement()

    document.querySelector('.js-result').innerHTML = result

    document.querySelector('.js-moves').innerHTML = `You
    <img src="imagens/${playerMove}-emoji.png" alt="" class="move-icon">
    <img src="imagens/${computerMove}-emoji.png" alt="" class="move-icon">
    Computer`

    /* alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}\n Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`) */
}

let question = document.querySelector('.question')

document.querySelector('.js-reset-button').addEventListener('click', () => {
    question.classList.add('question-appear')
})

document.querySelector('.js-reset-yes').addEventListener('click', () => {
    resetScore()
    question.classList.remove('question-appear')
})

document.querySelector('.js-reset-no').addEventListener('click', () => {
    question.classList.remove('question-appear');
});

function resetScore() {
    score.wins = 0
    score.losses = 0
    score.ties = 0
    localStorage.removeItem('score')
    updateScoreElement()     
}

document.body.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace') {
        question.classList.add('question-appear');
    }
})

function updateScoreElement() {
    document.querySelector('.js-score').
        innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`
}

function pickComputerMove() {
    const randomNumber = Math.random()
    let computerMove = ''

    if (randomNumber >= 0 && randomNumber < 1/3) {
        computerMove = 'rock'
    } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
        computerMove = 'paper'
    } else {
        computerMove = 'scissors'
    }

    return computerMove
}