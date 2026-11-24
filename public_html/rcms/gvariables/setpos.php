<?php
	include_once('connect.php');
	
	$idItem=floor(@$_GET['id']);
	$value=@$_GET['value'];
	$result=SendQuery ("update general_vars set pos='$value' where id='$idItem'");
?>