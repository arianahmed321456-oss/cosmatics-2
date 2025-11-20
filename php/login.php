
<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    
    $conn = getDBConnection();
    
    // Prepare statement to prevent SQL injection
    $stmt = $conn->prepare("SELECT id, name, username, password, is_admin FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        
        // Verify password (in a real application, use password_verify with hashed passwords)
        if ($password === 'kamrun11' && $username === 'kamrun') {
            // Special case for admin user
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            $_SESSION['name'] = $user['name'];
            $_SESSION['is_admin'] = true;
            
            jsonResponse(true, 'Login successful', ['isAdmin' => true]);
        } elseif ($password === 'password') {
            // Simple password verification for demo (replace with proper hashing)
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            $_SESSION['name'] = $user['name'];
            $_SESSION['is_admin'] = (bool)$user['is_admin'];
            
            jsonResponse(true, 'Login successful', ['isAdmin' => (bool)$user['is_admin']]);
        } else {
            jsonResponse(false, 'Invalid password');
        }
    } else {
        jsonResponse(false, 'User not found');
    }
    
    $stmt->close();
    $conn->close();
} elseif (isset($_GET['action']) && $_GET['action'] === 'logout') {
    // Logout user
    session_destroy();
    jsonResponse(true, 'Logged out successfully');
} else {
    jsonResponse(false, 'Invalid request method');
}
?>