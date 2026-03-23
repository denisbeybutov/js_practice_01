let myRandom = 0
let nearNumber = 0
let nearNumberPrev = 0
let moreLess = false
let action = false
let count = 7

document.querySelector('.generation-btn').addEventListener('click', function(){
    myRandom = Math.floor(Math.random() * 49 + 1)
    console.log(myRandom)
})

document.querySelector('#number').addEventListener('change', function(event){
    count--
    userInput = event.target.value
    if (userInput == myRandom) {
        document.querySelector('.answer').textContent = 'Вы угадали!'
        this.disabled = true
    }
    else {
        nearNumber =  myRandom - userInput 
    
        if (action === true){
            if (Math.abs(nearNumberPrev) > Math.abs(nearNumber)) {
                console.log('Ближе')
                document.querySelector('.answer').textContent = 'Ближе. '
                
            } else {
                console.log('Дальше')
                document.querySelector('.answer').textContent = 'Дальше. '
            }}
        
        if(myRandom - userInput > 0) {
            console.log('Больше')
            console.log(`Осталось попыток ${count}`)
            document.querySelector('.answer').textContent += `Больше. Осталось попыток ${count}`
        } else {
            console.log('Меньше')
            console.log(`Осталось попыток ${count}`)
            document.querySelector('.answer').textContent += `Меньше. Осталось попыток ${count}`
        }
        nearNumberPrev = nearNumber
        action = true
    }
    
    
    if (count === 0) this.disabled = true
});
