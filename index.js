document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const amountInput = document.querySelector('input[name="amount"]');
  const termInput = document.querySelector('input[name="term"]');
  const rateInput = document.querySelector('input[name="rate"]');
  const radioInputs = document.querySelectorAll('input[name="mortgageType"]');
  const radioWrapper = document.getElementById("radio-wrapper");

  document.querySelectorAll(".error-message").forEach(e => e.remove());
  document.querySelectorAll("input").forEach(input => input.classList.remove("border-red-500"));
  document.querySelectorAll("span.box-error").forEach(span => span.classList.remove("bg-red-200"));
  document.getElementById("errors").classList.remove("h-[70vh]");
  if (radioWrapper) radioWrapper.classList.remove("border-red-500");

  let isValid = true;

  if (amountInput.value.trim() === "") {
    addError(amountInput, "This field is required");
    isValid = false;
  }

  if (termInput.value.trim() === "") {
    addError(termInput, "This field is required");
    isValid = false;
  }

  if (rateInput.value.trim() === "") {
    addError(rateInput, "This field is required");
    isValid = false;
  }

  const radioSelected = [...radioInputs].some(input => input.checked);
  if (!radioSelected) {
    const p = document.createElement("p");
    p.classList.add("text-red-500", "text-sm", "error-message");
    p.innerText = "This field is required";
    radioWrapper.after(p);
    radioWrapper.classList.add("border-red-500");
    isValid = false;
  }

  if (isValid) {
    const amount = +amountInput.value;
    const term = +termInput.value;
    const rate = +rateInput.value;
    const type = [...radioInputs].find(input => input.checked).value;

    const monthlyRate = rate / 100 / 12;
    const totalMonths = term * 12;

    let monthly, total;
    if (type === "repayment") {
      monthly = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));
      total = monthly * totalMonths;
    } else {
      monthly = (amount * monthlyRate);
      total = monthly * totalMonths + amount;
    }

    document.getElementById("empty-result").classList.add("hidden");
    document.getElementById("final-result").classList.remove("hidden");

    document.getElementById("monthly-payment").textContent = "£" + monthly.toFixed(2).toLocaleString();
    document.getElementById("total-payment").textContent = "£" + total.toFixed(2).toLocaleString();
  }
});

function addError(input, message) {
  input.classList.add("border-red-500");
  document.getElementById("errors").classList.add("h-[70vh]");

  const box = input.parentElement.querySelector("span");
  if (box) box.classList.add("bg-red-200", "box-error");

  const p = document.createElement("p");
  p.classList.add("text-red-500", "text-sm", "error-message");
  p.innerText = message;
  input.parentElement.after(p);
}
document.getElementById("clear-btn").addEventListener("click", () => {
  document.querySelector("form").reset();
  document.getElementById("empty-result").classList.remove("hidden");
  document.getElementById("final-result").classList.add("hidden");
});
