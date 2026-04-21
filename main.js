let display = document.getElementById("display");

function append(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

/* دوال علمية */
function sin() {
  display.value = Math.sin(eval(display.value));
}

function cos() {
  display.value = Math.cos(eval(display.value));
}

function tan() {
  display.value = Math.tan(eval(display.value));
}

function log() {
  display.value = Math.log10(eval(display.value));
}
function sinh() {
  display.value = Math.sinh(eval(display.value));
}
function cosh() {
  display.value = Math.cosh(eval(display.value));
}

function ln() {
  display.value = Math.log(eval(display.value));
}

function sqrt() {
  display.value = Math.sqrt(eval(display.value));
}

function power(n) {
  display.value = Math.pow(eval(display.value), n);
}

function inverse() {
  display.value = 1 / eval(display.value);
}

function exp() {
  display.value = Math.exp(eval(display.value));
}

function factorial() {
  let num = eval(display.value);
  let result = 1;
  for (let i = 1; i <= num; i++) result *= i;
  display.value = result;
}
