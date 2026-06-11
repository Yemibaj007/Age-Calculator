function formatDateInput(value) {
  return value.toISOString().slice(0, 10);
}

function getDOB() {
  const dobInput = document.getElementById('inputDOB').value;
  const currentDateInput = document.getElementById('cdate').value;

  if (!dobInput || !currentDateInput) {
    alert('Please enter both Date of Birth and Current Date.');
    return;
  }

  const dob = new Date(dobInput);
  const currentDate = new Date(currentDateInput);

  if (Number.isNaN(dob.getTime()) || Number.isNaN(currentDate.getTime())) {
    alert('Please enter valid dates.');
    return;
  }

  if (currentDate < dob) {
    alert('Current date must be the same as or after your date of birth.');
    return;
  }

  let age = currentDate.getFullYear() - dob.getFullYear();
  const monthDifference = currentDate.getMonth() - dob.getMonth();

  if (monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < dob.getDate())) {
    age--;
  }

  document.getElementById('currentAge').textContent = `Your age is ${age} years.`;
}

function initializeCalculator() {
  const today = new Date();
  const todayValue = formatDateInput(today);
  const dobElement = document.getElementById('inputDOB');
  const currentDateElement = document.getElementById('cdate');

  dobElement.max = todayValue;
  currentDateElement.max = todayValue;
  currentDateElement.value = todayValue;

  document.getElementById('calculateBtn').addEventListener('click', getDOB);
}

window.addEventListener('DOMContentLoaded', initializeCalculator);
