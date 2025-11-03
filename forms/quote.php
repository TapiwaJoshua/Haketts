<?php

$receiving_email_address = 'info.haketts@gmail.com';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    $name = strip_tags(trim($_POST["name"]));
    $email = filter_var(trim($_POST["email"]), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($_POST["phone"]));
    $project_type = strip_tags(trim($_POST["type"]));
    $timeline = strip_tags(trim($_POST["timeline"]));
    $budget = isset($_POST["budget"]) ? strip_tags(trim($_POST["budget"])) : "Not specified";
    $message = strip_tags(trim($_POST["message"]));
    
    if (empty($name) || empty($email) || empty($phone) || empty($project_type) || empty($timeline) || empty($message)) {
        http_response_code(400);
        echo "Please fill in all required fields.";
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Please enter a valid email address.";
        exit;
    }
    
    $email_subject = "New Quote Request from $name - $project_type";
    $email_body = "You have received a new quote request from the website.\n\n";
    $email_body .= "CONTACT INFORMATION:\n";
    $email_body .= "Name: $name\n";
    $email_body .= "Email: $email\n";
    $email_body .= "Phone: $phone\n\n";
    $email_body .= "PROJECT DETAILS:\n";
    $email_body .= "Project Type: $project_type\n";
    $email_body .= "Timeline: $timeline\n";
    $email_body .= "Budget: $budget\n\n";
    $email_body .= "PROJECT DESCRIPTION:\n";
    $email_body .= "$message\n";
    
    $headers = "From: Haketts Website <noreply@hakettsinvestments.com>\r\n";
    $headers .= "Reply-To: $name <$email>\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    if (mail($receiving_email_address, $email_subject, $email_body, $headers)) {
        http_response_code(200);
        echo "OK";
    } else {
        http_response_code(500);
        echo "Oops! Something went wrong. Please try again later.";
    }
    
} else {
    http_response_code(403);
    echo "There was a problem with your submission. Please try again.";
}
?>
