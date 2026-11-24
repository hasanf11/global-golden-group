<?php 
include 'connect.php';

$q="delete from datacategory where trash='1'";
SendQuery($q);

?>