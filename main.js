function calculateage() {
    const birthdateInput = document.getElementById('birthdate');
    const birthdate = birthdateInput.value;
    const resultElement = document.getElementById('result');

    // Helper function to display a message and trigger the animation
    function displayResult(message) {
        resultElement.innerText = message;
        // Remove the class to reset the animation
        resultElement.classList.remove('result-visible');
        // Force a reflow to ensure the animation restarts
        void resultElement.offsetWidth;
        // Add the class to trigger the animation
        resultElement.classList.add('result-visible');
    }

    // 1. Validate that a date was selected
    if (!birthdate) {
        displayResult('Please enter your date of birth.');
        return;
    }

    const birthDate = new Date(birthdate);
    const today = new Date();

    // 2. Validate that the selected date is not in the future
    if (birthDate > today) {
        displayResult('You cannot be born in the future!');
        return;
    }

    // 3. Calculate the age, correcting for typos like getfullyear -> getFullYear
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate()
        < birthDate.getDate())) {
        age--;
    }

    // 4. Display the final result with an animation
    displayResult(`Your age is ${age} years.`);
}
