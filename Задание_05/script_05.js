const regex = /^[a-zA-z]$/
const regexNum = /^[0-9]$/
const answerElement = document.querySelector('.answer')

document.querySelector('#text').addEventListener('change', function(event) {
    myValue = event.target.value.trim()
    answerElement.innerHTML = ''
    
    if(regexNum.test(myValue)) {
        answerElement.innerHTML = `Цифра`
    } else if (regex.test(myValue)) {
        answerElement.innerHTML = `Латинская буква`
    } else {
        answerElement.innerHTML = `Неизвестный символ`
    }
})