<?php
	include_once('connect.php');
	$err=0;
	
	if(isset($_GET['itemID']))
	$itemID=$_GET['itemID'];
	else
	$err++;
	
	if($err>0)
	echo 'Delete failed, Please inform the admin about this failure';
	else
	{
		include("connect.php");
		
		$result=SendQuery ("update datacategory set Trash=0 where id in ($itemID)");
	}
?>		
