<?php
// Get the message from the form
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

if (empty($message)) {
    echo "Error: No message provided.";
    exit;
}

// Your WhatsApp number (recipient)
$your_whatsapp = '923141308832'; // Without + for the URL

// Optional: Add the "sender" number to the message (as you requested)
$sender_number = '03197076962';
$message_with_sender = "From: $sender_number\n\n$message";

// Encode the message for the URL
$encoded_message = urlencode($message_with_sender);

// WhatsApp click-to-chat URL
$whatsapp_url = "https://wa.me/$your_whatsapp?text=$encoded_message";

// Redirect to WhatsApp
header("Location: $whatsapp_url");
exit;
?>