let myValue

function FizzBuzz (num) {
    if (num % 3 === 0 && num % 5 === 0) {
        console.log("FizzBuzz")
    } else {
        if (num % 3 === 0) console.log("Fizz")
        else {
            if (num % 5 === 0) console.log("Buzz")
        }
    }
}

document.querySelector('#number').addEventListener('change', function(event){
    myValue = event.target.value
    FizzBuzz(myValue)
})



