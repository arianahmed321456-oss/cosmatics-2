
<?php
require_once 'config.php';

// Check if user is admin
if (!isAdmin()) {
    jsonResponse(false, 'Unauthorized access');
}

$conn = getDBConnection();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'];
    
    if ($action === 'create') {
        // Create new product
        $name = trim($_POST['name']);
        $price = floatval($_POST['price']);
        $category = $_POST['category'];
        $description = trim($_POST['description']);
        
        $stmt = $conn->prepare("INSERT INTO products (name, price, category, description) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("sdss", $name, $price, $category, $description);
        
        if ($stmt->execute()) {
            jsonResponse(true, 'Product created successfully');
        } else {
            jsonResponse(false, 'Error creating product: ' . $conn->error);
        }
        
        $stmt->close();
        
    } elseif ($action === 'update') {
        // Update product
        $id = intval($_POST['id']);
        $name = trim($_POST['name']);
        $price = floatval($_POST['price']);
        $category = $_POST['category'];
        $description = trim($_POST['description']);
        
        $stmt = $conn->prepare("UPDATE products SET name = ?, price = ?, category = ?, description = ? WHERE id = ?");
        $stmt->bind_param("sdssi", $name, $price, $category, $description, $id);
        
        if ($stmt->execute()) {
            jsonResponse(true, 'Product updated successfully');
        } else {
            jsonResponse(false, 'Error updating product: ' . $conn->error);
        }
        
        $stmt->close();
        
    } elseif ($action === 'delete') {
        // Delete product
        $id = intval($_POST['id']);
        
        $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            jsonResponse(true, 'Product deleted successfully');
        } else {
            jsonResponse(false, 'Error deleting product: ' . $conn->error);
        }
        
        $stmt->close();
    }
} else {
    jsonResponse(false, 'Invalid request method');
}

$conn->close();
?>