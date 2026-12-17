const less = document.querySelector('#less');
const more = document.querySelector('#more');
const count = document.querySelector('#count');
let howMany = 0;

less.addEventListener('click', () => {
  if (howMany === 0) {
    alert('Nie może być mniej niż zero!');
  } else {
    howMany -= 1;
    count.textContent = howMany;
  }
});

more.addEventListener('click', () => {
  howMany += 1;
  count.textContent = howMany;
});
