<?php
ini_set("display_errors", 1);
ini_set("track_errors", 1);
ini_set("html_errors", 1);
error_reporting(E_ALL);
set_error_handler("var_dump");

$a = 0
$a = 'info@gggroup.pro';
$b = 'darcksx@gmail.com';

$headers  = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-type: text/html; charset=utf-8' . "\r\n";
$headers .= "From: ".$a."\r\n";
	
if(mail($b, 'subject', 'test', $headers)) {
    echo 1;
} else {echo 0;}
 