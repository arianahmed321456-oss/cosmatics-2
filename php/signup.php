
<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    
    // Basic validation
    if (empty($name) || empty($email) || empty($username) || empty($password)) {
        jsonResponse(false, 'All fields are required');
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(false, 'Invalid email format');
    }
    
    $conn = getDBConnection();
    
    // Check if username or email already exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
    $stmt->bind_param("ss", $username, $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        jsonResponse(false, 'Username or email already exists');
    }
    
    // Insert new user (in a real application, hash the password)
    $stmt = $conn->prepare("INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $name, $email, $username, $password);
    
    if ($stmt->execute()) {
        jsonResponse(true, 'Account created successfully');
    } else {
        jsonResponse(false, 'Error creating account: ' . $conn->error);
    }
    
    $stmt->close();
    $conn->close();
} else {
    jsonResponse(false, 'Invalid request method');
}
?>