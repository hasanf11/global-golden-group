<?php
	include_once('connect.php');
	
	$itemID=@$_GET['itemID'];
	
	$result=SendQuery ("update media_files set active=1 where id in($itemID)");
	
?>