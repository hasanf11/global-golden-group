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
		// contains childs
		$result0=SendQuery ("select id from datacategory where parent='$itemID'");
		if(mysqli_affected_rows($db)>0)
		{
			$err++;
			$msg='Delete failed because this section contains childs';
		}
		
		// contains data in datatable
		$result0=SendQuery ("select id from datatable where categoryid='$itemID'");
		if(mysqli_affected_rows($db)>0)
		{
			$err++;
			$msg='Delete failed because this section contains data';
		}
		
		if($err>0)
		{
			echo($msg);
		}
		else
		{
			$result=SendQuery ("delete from media_relation_cat where categoryid='$itemID'");
			$result=SendQuery ("delete from datacategory where id='$itemID'");
		}	
	}
?>		
