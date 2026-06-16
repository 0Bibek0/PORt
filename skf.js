loginForm = document.getElementById('login-form');
username = document.getElementById('username');
password = document.getElementById('password');
email = document.getElementById('email');
errorUsername = document.getElementById('username-error');
errorPassword = document.getElementById('password-error');
errorEmail = document.getElementById('email-error');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    validateLogin();
}
);

function validateLogin(){
    username=username.value.trim();
    password=password.value.trim();
    email=email.value.trim();

    if(username === '' && password === '' && email === ''){
        errorUsername.textContent = 'Please fill in this field.';
        errorPassword.textContent = 'Please fill in this field.';
        errorEmail.textContent = 'Please fill in this field.';
    }
    else if(password.length < 6){
        errorPassword.textContent = 'Password must be at least 6 characters long.';
    }
    else if(!email.includes('@') || !email.includes('.')){
        errorEmail.textContent = 'Please enter a valid email address.';
    }
    else {
        alert('Login successful!');
    }
}
