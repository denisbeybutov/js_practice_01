let userNumber = 0
let userNumberArray = []
let userSymbol = ''

document.querySelector('#number').addEventListener('change', function(event){

    userNumber = event.target.value
    userNumberArray = [...userNumber]

    document.querySelector('.answer').textContent = `${userNumberArray.join(userSymbol)}`
})

document.querySelector('#text').addEventListener('change', function(event){

    userSymbol = event.target.value

    document.querySelector('.answer').textContent = `${userNumberArray.join(userSymbol)}`
})

