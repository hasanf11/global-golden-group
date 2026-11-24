<?php
	include_once('connect.php');
	$idItem=floor(@$_GET['id']);
	$value=@$_GET['value'];
	$result=SendQuery ("update datacategory set pos='$value' where id='$idItem'");
?>