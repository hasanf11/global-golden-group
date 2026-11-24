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
		include("../globalvars.php");
		include("connect.php");
		
		$msg='';
		
		$result=SendQuery ("delete from enum_lang_detail where enumId in ($itemID)");
		$result=SendQuery ("delete from enum_lang_general where id in ($itemID)");	
	}
?>