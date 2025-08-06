//your JS code here. If required.

  <script>
    // Get the input field by ID
    const inputField = document.getElementById("fname");

    // Add a blur event listener
    inputField.addEventListener("blur", function () {
      // Convert the input value to uppercase
      inputField.value = inputField.value.toUpperCase();
    });
  </script>