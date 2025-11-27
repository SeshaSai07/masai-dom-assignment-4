// FIXED: Corrected the wrong id "#massage" → "#message"
const para = document.querySelector('#message');

// FIXED: getElementByName → getElementById
const textButton = document.getElementById('textButton');

// FIXED: addClickEventListener → addEventListener("click", ...)
textButton.addEventListener('click', () => {

  // FIXED: contentText → textContent
  para.textContent = 'New Message';
});

const box = document.getElementById('box');
const colorButton = document.getElementById('colorButton');

colorButton.addEventListener('click', () => {

  // FIXED: styl → style
  box.style.backgroundColor = 'blue';
});