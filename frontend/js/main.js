
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        const res = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = 'dashboard.html';
        } else {
            alert(data.message);
        }
    });
}

const courseList = document.getElementById('courseList');
if (courseList) {
    const user = JSON.parse(localStorage.getItem('user'));
    fetch('http://localhost:3000/courses', {
        headers: { 'Authorization': user ? user.role : '' }
    })
    .then(res => res.json())
    .then(data => {
        courseList.innerHTML = data.map(c => `<div class="card mb-2"><div class="card-body"><h5 class="card-title">${c.title}</h5><p>${c.description}</p></div></div>`).join('');
    });
}
