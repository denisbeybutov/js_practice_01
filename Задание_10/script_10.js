document.querySelector('#text').addEventListener('change', function(event){
    console.log(event.target.value)
    let userInput = event.target.value
    if (userInput.length >= 6 && /\d/.test(userInput) && /[A-Z]/.test(userInput) && /[!@#$%^&*]/.test(userInput)) {
        console.log('Пароль надежный')
        document.querySelector('.answer').textContent = 'Пароль надежный'
    }
    else {
        console.log('Пароль слабый')
        document.querySelector('.answer').textContent = 'Пароль слабый'
    }
})
