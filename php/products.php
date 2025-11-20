
<?php
require_once 'config.php';

$conn = getDBConnection();

// Get all products
$sql = "SELECT id, name, price, category, description, image_url FROM products ORDER BY created_at DESC";
$result = $conn->query($sql);

$products = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

$conn->close();

jsonResponse(true, 'Products retrieved', ['products' => $products]);
?>