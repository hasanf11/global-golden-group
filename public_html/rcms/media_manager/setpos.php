<?php
	include_once('connect.php');
	$idItem=floor(@$_GET['id']);
	$value=@$_GET['value'];

	$result=SendQuery ("update media_files set pos='$value' where id='$idItem'");
?>