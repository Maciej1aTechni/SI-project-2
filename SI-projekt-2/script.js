const counters = document.querySelectorAll('.counter');

for (const counter of counters) {
  const less = counter.querySelector('.less');
  const more = counter.querySelector('.more');
  const count = counter.querySelector('.count');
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
}
