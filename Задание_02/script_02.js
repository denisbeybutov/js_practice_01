let myValue

function FizzBuzz (num) {
    for (let i = 1; i <= num; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(i,": FizzBuzz")
        } else {
            if (i % 3 === 0) console.log(i,": Fizz")
            else {
                if (i % 5 === 0) console.log(i,": Buzz")
            }
        }
    }
}

document.querySelector('#number').addEventListener('change', function(event){
    myValue = event.target.value
    FizzBuzz(myValue)
})



