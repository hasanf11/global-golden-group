<?php
	include_once('connect.php');
	
	$itemID=@$_GET['itemID'];
	
	$result=SendQuery ("update media_files set active=0 where id in($itemID)");
	
?>