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
		$result=SendQuery ("update datatable set active=0, trash=1 where id in($itemID)");
	}
?>		
