function loginStudent() {
  const id = document.getElementById('studentId').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  if (!id || !password) {
    message.textContent = 'Please fill in all fields';
    message.style.color = 'red';
    return;
  }

  if (id === 'student123' && password === 'pass123') {
    message.textContent = 'Login successful!';
    message.style.color = 'green';
  } else {
    message.textContent = 'Invalid login details';
    message.style.color = 'red';
  }
}
