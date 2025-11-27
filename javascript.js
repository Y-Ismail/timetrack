const dailybtn = document.getElementById('dailybtn');
const weeklybtn = document.getElementById('weeklybtn');
const monthlybtn = document.getElementById('monthlybtn');
const daily = document.querySelectorAll(".daily");
const weekly = document.querySelectorAll(".weekly");
const monthly = document.querySelectorAll(".monthly");


dailybtn.addEventListener('click',() => {
    dailybtn.classList.add('active')
    weeklybtn.classList.remove('active')
    monthlybtn.classList.remove('active')
    daily.forEach(div => {
        div.classList.add('active')
    })
    weekly.forEach(div => {
        div.classList.remove('active')
    })
    monthly.forEach(div => {
        div.classList.remove('active')
    })

})
weeklybtn.addEventListener('click',() => {
    dailybtn.classList.remove('active')
    weeklybtn.classList.add('active')
    monthlybtn.classList.remove('active')
    weekly.forEach(div => {
        div.classList.add('active')
    })
    daily.forEach(div => {
        div.classList.remove('active')
    })
    monthly.forEach(div => {
        div.classList.remove('active')
    })


})
monthlybtn.addEventListener('click',() => {
    dailybtn.classList.remove('active')
    weeklybtn.classList.remove('active')
    monthlybtn.classList.add('active')
    monthly.forEach(div => {
        div.classList.add('active')
    })
    daily.forEach(div => {
        div.classList.remove('active')
    })
    weekly.forEach(div => {
        div.classList.remove('active')
    })
})



