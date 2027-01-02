<?php

$dsn="mysql:host=localhost;dbname=beeutica;charset=utf8mb4";
if($_SERVER["REQUEST_METHOD"]==="POST"){
    $name=$_POST["name"] ?? "";
    $mail=$_POST["mail"] ?? "";
    $sub=$_POST["subject"] ?? "";
    $msg=$_POST["message"] ?? "";

    try{
        $pdo=new PDO($dsn,'root','',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
        $stmt=$pdo->prepare("INSERT INTO messages(name,email,subject,message) values(:name,:email,:subject,:message)");
        $stmt->execute([":name"=>$name,":email"=>$mail,":subject"=>$sub,":message"=>$msg]);
    }
    catch(PDOException $e){
        echo $e->getMessage();
    }
    catch(Throwable $e){
        echo $e->getMessage();
    }
}


?>