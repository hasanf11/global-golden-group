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
		$msg='';
		
		// contains childs
		$result0=SendQuery ("select id from general_vars where parent='$itemID'");
		if(mysqli_affected_rows($db)>0)
		{
			$err++;
			$msg='Delete failed because this section contains childs';
		}
		
		if($err>0)
		{
			echo($msg);
		}
		else
		{
			$result=SendQuery ("delete from general_vars where id='$itemID'");
			echo 'Delete done';	
		}	
	}
?>