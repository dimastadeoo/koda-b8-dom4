const title = document.createElement('h1')
title.classList.add('center')
title.textContent = 'Papan Catur'


const div = document.createElement('div')
div.classList.add('catur')

let x = 1
let y = 1

while (x < 9){
    y = 1

    while (y < 9) {
        if ((x + y) % 2 === 0){
            const span = document.createElement('span')
            span.classList.add('white')
            div.appendChild(span)
        }else{
            const span = document.createElement('span')
            span.classList.add('black')
            div.appendChild(span)
        }
        
        y++
    }
    x++
}


document.body.prepend(div)
document.body.prepend(title)