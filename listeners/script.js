// Задание 1: Повесить на кнопку обработчик события click
const btn = document.getElementById('btn');
const textInput = document.getElementById('text');
const square = document.getElementById('square');

btn.addEventListener('click', function() {
    const color = textInput.value;
    square.style.backgroundColor = color;
});
//В кружке (который внутри квадрата) есть кнопка. Дать ей свойство style="display: none; " 
const eBtn = document.getElementById('e_btn');
eBtn.style.display = 'none';

//3) Повесить на input[type=range] обработчик события input и реализовать такой функционал:

// при каждом изменении положения ползунка значение input[type=range] необходимо заносить 
// в свойства ширины и высоты кружка (который внутри квадрата) (height и width) (в процентах!!) 

// Задание 3: Повесить на input[type=range] обработчик события input
const range = document.getElementById('range');
const circle = document.getElementById('circle');

range.addEventListener('input', function() {
    const value = this.value;
    circle.style.width = value + '%';
    circle.style.height = value + '%';
});


