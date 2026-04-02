let colorPicker = document.querySelector('#color');
let colorPreview = document.querySelector('#colorPreview');
let colorHistory = document.querySelector('#colorHistory');
let clearHistory = document.querySelector('#clearHistory');


colorPicker.addEventListener('input', function(){
    const selectedColor = colorPicker.value;
    colorPreview.style.backgroundColor=selectedColor;

    addColorHistory(selectedColor);
});


function addColorHistory(color){
    const li = document.createElement('li');

    li.textContent=color;
    li.style.color=color;
    
    colorHistory.appendChild(li);
}

clearHistory.addEventListener('click', function(){
    colorHistory.innerHTML='';
});