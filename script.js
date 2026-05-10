// to get the 'check answer' button
document.getElementById("check-btn").addEventListener("click", function() {
    // get all question boxs
    let questions = document.querySelectorAll(".question");

    // make the starting score 0
    let score = 0;

    // loop forr each question
    questions.forEach((q) => {

        // getting the correct answer from data-answer in html
        let correct = q.getAttribute("data-answer");
        // getting the selected radio buttion if theres any
        let selected = q.querySelector("input[type='radio']:checked");
        // getting the feedback div under every question
        let feedback = q.querySelector(".feedback");
        // if you didnt select anything
        if (!selected)
        {
            // shows message asking you to select an answer
            feedback.textContent = "Please select an answer!";
            // makes the wrong text red
            feedback.className = "feedback wrong";
            // skip to next question
            return;
        }

        // if selected answer is correct
        if (selected.value === correct)
        {
            // shows the correct message
            feedback.textContent = "Correct!";
            // makes the text green
            feedback.className = "feedback correct";
            // increases score
            score++;
        }
        else
        {
            // shows the incorrect message
            feedback.textContent = "Incorrect!";
            // makes the text red
            feedback.className = "feedback wrong";
        }
});

// calculateing the percentage score
let percent = (score / questions.length) * 100;
// update the progress bar
document.getElementById("progress-bar").value = percent;

// create result text
let resultText = `${score} out of ${questions.length} correct`;
// shows the result under progress bar
document.getElementById("result-text").textContent = resultText;
// set popup text
document.getElementById("popup-text").textContent =
`you got ${resultText}`

// shows the popup
document.getElementById("popup").classList.remove("hidden");
});

// when you click ok in the popup
document.getElementById("close-popup").addEventListener("click", function() {
    // hide the popup again after
    document.getElementById("popup").classList.add("hidden");
});

// the order section
document.getElementById("order-form").addEventListener("submit", function(e) {
    // stops page from refreshing when the form is submitted
    e.preventDefault();
    // get first name input
    let firstName = document.getElementById("firstName");

    // get last name input
    let lastName = document.getElementById("lastName");

    // get email input
    let email = document.getElementById("email");
    // get order text area input
    let orderText = document.getElementById("orderText");
    // makes the  validation flag to true at the start
    let valid = true;
    // remove all previous error messages
    document.querySelectorAll(".error").forEach(err => {
        // clear error text
        err.textContent = "";
    });

    // check if first name is empty
    if (firstName.value.trim() === "") {
        // shows the error under the first name
        firstName.nextElementSibling.textContent = "First name is required";
        // marks the form as invalid
        valid = false
    }
    // checks if the last name is empty
    if (lastName.value.trim() === "")
    {
        // shows the errur under the last name
        lastName.nextElementSibling.textContent= "Last name is required";
        // marks the form as invalid
        valid = false;
    }
    // checks if the email has @ and .
    if (!email.value.includes("@") || !email.value.includes("."))
    {
        // show error under email input
        email.nextElementSibling.textContent = "Enter a valid email";
        // mark form as invalid
        valid = false;
    }
    // checks if the order text is empty
    if (orderText.value.trim() === "") {
        // shows error under the order box
        orderText.nextElementSibling.textContent = "Please write your order";
        // mark form as invalid
        valid = false;
    }

    // if everything is valid
    if (valid)
    {
        // makes the popup message text
        document.getElementById("order-popup-text").textContent = "Order placed successfully! We will contact you soon.";
        // show popup by removing hidden class
        document.getElementById("order-popup").classList.remove("hidden");
        // resets form after correct submission
        this.reset();
    }
});
// close popup when the ok button is clicked
document.getElementById("close-order-popup").addEventListener("click", function(){
    // hides the popup again
    document.getElementById("order-popup").classList.add("hidden");
});
