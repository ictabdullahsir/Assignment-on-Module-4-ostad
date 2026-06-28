let count = 0;
const display = document.getElementById('dis');
const increment = document.getElementById('inc');
const decrement = document.getElementById('drec');
const resetall = document.getElementById('reset');


increment.addEventListener('click', () => {
    count++;
    display.textContent = count;
});

decrement.addEventListener('click', () => {
    count--;
    if (count < 0) {
    count=0;
}
    display.textContent = count;
});

resetall.addEventListener('click', () => {
    count = 0;
    display.textContent = count;
});