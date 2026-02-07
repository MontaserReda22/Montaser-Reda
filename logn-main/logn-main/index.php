<?php
session_start();

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "login_db";

// إنشاء الاتصال بقاعدة البيانات
$conn = new mysqli($servername, $username, $password, $dbname);

// التحقق من الاتصال
if ($conn->connect_error) {
    die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if (isset($_POST['signup'])) {
        $fullname = $_POST['fullname'];
        $email = $_POST['email'];
        $password = $_POST['password'];
        $confirm_password = $_POST['confirm_password'];

        // التحقق من أن كلمة المرور وتأكيد كلمة المرور متطابقتان
        if ($password !== $confirm_password) {
            $signup_error = "كلمة المرور وتأكيد كلمة المرور غير متطابقتين.";
        } else {
            // منع حقن SQL
            $fullname = $conn->real_escape_string($fullname);
            $email = $conn->real_escape_string($email);
            $password = password_hash($conn->real_escape_string($password), PASSWORD_DEFAULT);

            // التحقق مما إذا كان البريد الإلكتروني موجودًا بالفعل
            $sql = "SELECT id FROM users WHERE email = '$email'";
            $result = $conn->query($sql);

            if ($result->num_rows > 0) {
                $signup_error = "البريد الإلكتروني موجود بالفعل. استخدم بريدًا إلكترونيًا آخر.";
            } else {
                // إدراج المستخدم الجديد في قاعدة البيانات
                $sql = "INSERT INTO users (username, email, password) VALUES ('$fullname', '$email', '$password')";
                if ($conn->query($sql) === TRUE) {
                    $signup_success = "تم إنشاء الحساب بنجاح!";
                } else {
                    $signup_error = "حدث خطأ أثناء إنشاء الحساب: " . $conn->error;
                }
            }
        }
    } elseif (isset($_POST['signin'])) {
        $email = $_POST['email'];
        $password = $_POST['password'];

        // منع حقن SQL
        $email = $conn->real_escape_string($email);

        // جلب المستخدم من قاعدة البيانات
        $sql = "SELECT id, username, password FROM users WHERE email = '$email'";
        $result = $conn->query($sql);

        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            // التحقق من كلمة المرور
            if (password_verify($password, $row['password'])) {
                $_SESSION['username'] = $row['username'];
                header("Location: index.html");
                exit();
            } else {
                $signin_error = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
            }
        } else {
            $signin_error = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
        }
    }
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style1.css">
    <title>2MR</title>
</head>
<body>
    
<div class="container" id="container">
    <div class="form-container sign-up-container">
        <form method="post" action="">
            <h1>Create Account</h1>
            <div class="social-container">
            </div>
            <span>or use your email for registration</span>
            <input type="text" name="fullname" placeholder="Name" required />
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <input type="password" name="confirm_password" placeholder="Confirm Password" required />
            <button type="submit" name="signup">Sign Up</button>
            <?php if (isset($signup_error)) { echo "<p style='color: red;'>$signup_error</p>"; } ?>
            <?php if (isset($signup_success)) { echo "<p style='color: green;'>$signup_success</p>"; } ?>
        </form>
    </div>
    <div class="form-container sign-in-container">
        <form method="post" action="">
            <h1>Sign in</h1>
            <div class="social-container">
            </div>
            <span>or use your account</span>
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <a href="#">Forgot your password?</a>
            <button type="submit" name="signin">Sign In</button>
            <?php if (isset($signin_error)) { echo "<p style='color: red;'>$signin_error</p>"; } ?>
        </form>
    </div>
    <div class="overlay-container">
        <div class="overlay">
            <div class="overlay-panel overlay-left">
                <h1>Welcome Back!</h1>
                <p>To keep connected with us please login with your personal info</p>
                <button class="ghost" id="signIn">Sign In</button>
            </div>
            <div class="overlay-panel overlay-right">
                <h1>Hello, Friend!</h1>
                <p>Enter your personal details and start journey with us</p>
                <button class="ghost" id="signUp">Sign Up</button>
            </div>
        </div>
    </div>
</div>

<script src="js/scoptt.js"></script>

</body>
</html>
