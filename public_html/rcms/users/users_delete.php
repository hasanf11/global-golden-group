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

		if($itemID!=$mUserId)
		{
			$result0=SendQuery ("select id from datatable where userid='$itemID'");
			if(mysqli_affected_rows($db)<=0)
			{
				$result=SendQuery ("delete from users where id='$itemID'");
			}
			else
			echo 'Delete failed, because it is related to some articles';
		}
		else
		echo 'Delete failed, because this user is logged in';
	}
?>		
