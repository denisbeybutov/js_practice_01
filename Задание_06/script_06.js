

document.querySelector('#number').addEventListener('change', function(event){
    userInput = event.target.value.trim();
    userInputLength = userInput.length;
    userInputArray = [];
    userOutpuArray = [];
    let action = false;

    for(i = 0; i < userInputLength; i++) {
        userInputArray.push(userInput[i])
        
        if (userInput[(userInputLength-1) - i] === "0" && action === false) continue
        action = true
        userOutpuArray.push(userInput[(userInputLength-1) - i])
        
    }
    console.log(userInputArray)
    console.log(userOutpuArray)
    
    document.querySelector('.answer').textContent = userOutpuArray.join('')

});
