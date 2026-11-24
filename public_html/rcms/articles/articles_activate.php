<?php include_once('connect.php'); ?>
<?php
	if(isset($_GET['itemID']))
	$id=$_GET['itemID'];
	else
	die($nopermission); 
	
	if(isset($_GET['sVALUE']))
	$value=$_GET['sVALUE'];
	else
	die($nopermission); 
?>
<?php
	require_once('connect.php'); 
	
	$result=SendQuery ("update datatable set active='$value' where id='$id'");
?>