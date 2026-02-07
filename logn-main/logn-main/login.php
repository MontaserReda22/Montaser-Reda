<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // اتصال بقاعدة البيانات
    $conn = new mysqli('localhost', 'root', '', 'login_db');

    // التحقق من الاتصال
    if ($conn->connect_error) {
        die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
    }

    // منع حقن SQL
    $username = $conn->real_escape_string($username);

    // جلب المستخدم من قاعدة البيانات
    $sql = "SELECT id, username, password FROM users WHERE username = '$username'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        // التحقق من كلمة المرور
        if (password_verify($password, $row['password'])) {
            $_SESSION['username'] = $row['username'];
            header("Location: welcome.php");
            exit();
        } else {
            echo "اسم المستخدم أو كلمة المرور غير صحيحة.";
        }
    } else {
        echo "اسم المستخدم أو كلمة المرور غير صحيحة.";
    }

    $conn->close();
}
?>


<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>تسجيل الدخول</title>
</head>
<body>
    <form method="post" action="">
        <label for="username">اسمض المستخدم:</label>
        <input type="text" id="username" name="username" required>
        <br>
        <label for="password">كلمة المرور:</label>
        <input type="password" id="password" name="password" required>
        <br>
        <button type="submit">تسجيل الدخول</button>
    </form>
</body>
</html>
