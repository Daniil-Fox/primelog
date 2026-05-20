const time = 10000;
const step = 1;

function outNum(num, elem) {
  let e = elem;
  let n = Math.round(num / 1.2);
  let t = Math.round(time / (num / step));
  let interval = setInterval(() => {
    n = n + step;
    if (n == num) {
      clearInterval(interval);
    }
    e.innerHTML = n;
  }, t);
}
document.querySelectorAll("[data-fig]").forEach((elem) => {
  const num = elem.dataset.fig;
  outNum(num, elem.querySelector("span"));
});
