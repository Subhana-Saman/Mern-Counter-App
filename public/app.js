const count = document.getElementById('count');

// Load initial value

function loadCount(){
fetch('/get')
.then((res) => res.json())
.then((data) => count.innerText = data.value)
}

loadCount()


// Increment

function increment(){
    fetch('/increment',{
        method:'POST'
    })
   .then((res) => res.json()) 
   .then((data) => count.innerText = data.value)
}


// Decrement

function decrement(){
    fetch('/decrement',{
        method :'POST'
    })
    .then((res) => res.json())
    .then((data) => count.innerText = data.value)
}

//Reset

function reset (){
    fetch('/reset',{
        method: 'POST'
    })
    .then((res) => res.json())
    .then((data) => count.innerText = data.value)
}

