let myValue
let count = 0
const answer1 = "париж"
const answer2 = 4
const answer3 = "голубой"

console.log()

document.querySelector('#text1').addEventListener('change', function(event){
    myValue = event.target.value
    
    if (myValue.toLowerCase() === answer1) {
        count++
    }

    this.disabled = true
    document.querySelector('#question-one').classList.add('hidden')
    document.querySelector('#question-two').classList.remove('hidden')

})

document.querySelector('#text2').addEventListener('change', function(event){
    myValue = event.target.value

    if (parseInt(myValue) === answer2) {
        count++
       
    }

    this.disabled = true
    document.querySelector('#question-two').classList.add('hidden')
    document.querySelector('#question-three').classList.remove('hidden')
})

document.querySelector('#text3').addEventListener('change', function(event){
    myValue = event.target.value
    
    if (myValue.toLowerCase() === answer3) {
        count++
    }

    document.querySelector('.answer3').innerHTML = `Ответ: вы набрали ${count} из 3`
    this.disabled = true
    
})
