<?php include_once('connect.php'); ?>
<?php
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
		
		$result=SendQuery ("update datatable set active=0, trash=0 where id in ($itemID)");
	}
?>		
