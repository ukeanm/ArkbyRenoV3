<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = filter_var(trim($_POST["email"]), FILTER_VALIDATE_EMAIL);

    if (!$email) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid email address."]);
        exit;
    }

    $teamEmails = [
        "team1@example.com",
        "team2@example.com"
    ];

    $subjectTeam = "New Newsletter Subscription";
    $messageTeam = "New newsletter subscription from: $email";

    $headersTeam = "From: noreply@arkbyreno.com\r\n";
    $headersTeam .= "Reply-To: $email\r\n";
    $headersTeam .= "Content-Type: text/plain; charset=utf-8\r\n";

    foreach ($teamEmails as $to) {
        mail($to, $subjectTeam, $messageTeam, $headersTeam);
    }

    $subjectUser = "Thank you for subscribing to ArkByReno Newsletter";
    $messageUser = "Hello,\n\nThank you for subscribing to our newsletter. We will keep you updated with the latest news and offers.\n\nBest regards,\nArkByReno Team";

    $headersUser = "From: noreply@arkbyreno.com\r\n";
    $headersUser .= "Content-Type: text/plain; charset=utf-8\r\n";

    mail($email, $subjectUser, $messageUser, $headersUser);

    http_response_code(200);
    exit;
}

http_response_code(405);
echo json_encode(["status" => "error", "message" => "Invalid request method."]);
exit;