<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    // Set recipient email address
    $to = "savarikingoo@gmail.com";

    // Set email subject
    $subject = "New Contact Form Submission from $name";

    // Build the email content
    $email_content = "Name: $name\n";
    $email_content .= "Email: $email\n\n";
    $email_content .= "Message:\n$message\n";

    // Set email headers
    $headers = "From: $name <$email>";

    // Send the email
    if (mail($to, $subject, $email_content, $headers)) {
        // Redirect with success status
        header("Location: contact.html?status=success");
        exit();
    } else {
        // Redirect with error status
        header("Location: contact.html?status=error");
        exit();
    }
} else {
    // Redirect if the form is not submitted
    header("Location: contact.html");
    exit();
}
?>