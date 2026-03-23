let myValue
let count = 3
const correctPassword = "1234"


document.querySelector('#text').addEventListener('change', function(event){
    myValue = event.target.value
    console.log(myValue)
    console.log(count)
    
    if (count > 0) {
        if (myValue === correctPassword) {
            document.querySelector('.answer').innerHTML = 'Ответ: доступ разрешен'
            document.querySelector('#text').disabled = true
        } else {
                document.querySelector('.answer').innerHTML = 'Ответ: доступ запрещен'
        }
        count--;
        document.querySelector('#label').innerHTML = `Введите пароль (осталось ${count} попытки)`
    }
    if (count === 0) {
        document.querySelector('#text').disabled = true
    }
    
})



