// const titleElement = document.querySelector('.titleH1');
// console.log("🚀 ~ titleElement:", titleElement)
// // btn
// const btnElement = document.querySelector('.changeContentButton');
// console.log("🚀 ~ btnElement:", btnElement)

// let isChanged = false;

// btnElement.addEventListener('click', () => {
//     isChanged = !isChanged;
//     if(isChanged){ // Neu isChanged la true thi thay doi style
//         console.log('is changed la:', isChanged)
//         titleElement.innerText = 'DAY LA NOI DUNG';
//         titleElement.style.color = 'red'
//     }
//     else { // Neu isChanged la false thi tra ve trang thai ban dau
//         console.log('is changed la:', isChanged)
//         titleElement.innerText = 'This is content';
//         titleElement.style.color = 'black'
//     }
// })


// get input
const inputElement = document.querySelector('.inputField');
const btn = document.querySelector('.btn');
const taskContent = document.querySelector('.taskContainer');
console.log("🚀 ~ taskContent:", taskContent)

btn.addEventListener('click', () => {
    const inputValue = inputElement.value;
    taskContent.style.display = 'block'
    // get ra the span trong taskContent
    const spanElement = taskContent.querySelector('.taskText');
    spanElement.innerText = inputValue;
});


localStorage.setItem("myCat", "Tom");
localStorage.setItem("myName", "Huyen");