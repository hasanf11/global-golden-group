<?php
// $DB_Name = "barmajag_qoasis";
// $DB_Username='barmajag_qoasis';
// $DB_Password='Hsein123*+';

$DB_Name = "qoasis";
$DB_Username='root';
$DB_Password='';

$db = new mysqli("localhost", $DB_Username, $DB_Password, $DB_Name);

mysqli_set_charset($db,"utf8");

?>