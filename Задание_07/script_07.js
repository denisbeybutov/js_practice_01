

document.querySelector('#number').addEventListener('change', function(event){
    userInput = event.target.value
    userInputLength = userInput.length;
    
    let sum = 0
    for (let i = 0; i < userInputLength; i++) {
        sum += parseInt(userInput[i])
    }
    document.querySelector('.answer').textContent = `Сумма цифр: ${sum}`

});
