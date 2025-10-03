$(document).ready(function() {

    function initializeAdmin() {
        if (!localStorage.getItem('userDatabase')) {
            let adminUser = [{
                username: "Admin",
                email: "admin@gmail.com",
                password: "Admin_123"
            }];
            localStorage.setItem('userDatabase', JSON.stringify(adminUser));
        }
    }
    initializeAdmin();


    $.validator.addMethod("strongPassword", function(value, element) {
        return this.optional(element) ||
            (value.length >= 8 &&
                /[a-z]/.test(value) &&
                /[A-Z]/.test(value) &&
                /[0-9]/.test(value) &&
                /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(value));
    }, "Password must be at least 8 characters long and contain an uppercase letter, a lowercase letter, a number, and a symbol.");


    if ($("#loginForm").length) {
        $("#loginForm").validate({
            rules: {  },
            messages: {  },
            submitHandler: function(form) {
                let users = JSON.parse(localStorage.getItem('userDatabase')) || [];
                
                let enteredIdentifier = $("#login_identifier").val();
                let enteredPassword = $("#password").val();

                let foundUser = users.find(user => 
                    (user.username === enteredIdentifier || user.email === enteredIdentifier) && 
                    user.password === enteredPassword
                );

                if (foundUser) {
                    localStorage.setItem('loggedInUser', foundUser.username);
                    window.location.href = "landing.html";
                } else {
                    if ($("#loginError").length === 0) {
                        $(form).prepend('<div id="loginError" class="alert alert-danger">Invalid credentials.</div>');
                    }
                }
                return false;
            }
        });
    }

    if ($("#registerForm").length) {
        $("#registerForm").validate({
            rules: {
                username: { required: true, minlength: 3 },
                email: { required: true, email: true },
                password: { required: true, strongPassword: true },
                confirm_password: { required: true, equalTo: "#password" }
            },
            messages: {  },
            submitHandler: function(form) {
                let users = JSON.parse(localStorage.getItem('userDatabase')) || [];

                let newUsername = $("#username").val();
                let newEmail = $("#email").val();

                let userExists = users.some(user => user.username === newUsername || user.email === newEmail);

                if (userExists) {
                    alert("A user with this username or email already exists. Please choose another.");
                    return false;
                }

                let newUser = {
                    username: newUsername,
                    email: newEmail,
                    password: $("#password").val()
                };

                users.push(newUser);

                localStorage.setItem('userDatabase', JSON.stringify(users));

                alert("Registration successful! You can now log in.");
                window.location.href = "index.html";
                return false;
            }
        });
    }

    if ($("#welcomeMessage").length) {
        var username = localStorage.getItem('loggedInUser');
        if (username) {
            $("#welcomeMessage").text("Welcome, " + username + "!");
        } else {
            alert("You are not logged in. Redirecting to login page.");
            window.location.href = "index.html";
        }
        $("#logoutButton").on('click', function() {
            localStorage.removeItem('loggedInUser');
            alert("You have been logged out.");
            window.location.href = "index.html";
        });
    }
});