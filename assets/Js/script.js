const counters = document.querySelectorAll('.counter-section');

counters.forEach(counter =>{
    counter.innerText = '0'

    const updateCounter = () =>{
        const target = +counter.getAttribute('data-target')
        const c = +counter.innerText

        const increment = target / 300 
        if (c < target) {
            counter.innerText = `${Math.ceil(c+increment)}`
            setTimeout(updateCounter , 1)
        }
        else {
            counter.innerText =target
        }
    }

    updateCounter()
})


// const counters = document.querySelectorAll('.counter-section')

// counters.forEach(counter => {
//     counter.innerText = '0'


//     const updateCounter = () => {
//         const target = +counter.getAttribute('data-target')
//         const c = +counter.innerText

//         const increment = target / 200

//         if (c < target) {
//             counter.innerText = `${Math.ceil(c + increment)}`
//             setTimeout(updateCounter, 1)
//         } else {
//             counter.innerText = target
//         }
//     }

//     updateCounter()
// })