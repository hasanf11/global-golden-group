<?php
	include("../session.php");
	
	$err=0;
	
	if( isset($_GET['itemID']) )
		$itemID=$_GET['itemID'];
	else
		$err++;
	
	if( isset($_GET['func']) )
		$func=$_GET['func'];
	else
		$err++;
	
	if( $err>0 )
		echo 'Delete failed, Please inform the admin about this failure';
	else
	{
		include("connect.php");
		
		switch($func)
		{
			case "trash": SendQuery ("update `system_template` set `Trash` = '1' where `Id` in ($itemID) "); break;
			case "delete": SendQuery ("delete from `system_template` where `Id` in ($itemID) "); break;
			case "deleteall": SendQuery ("delete from `system_template` where `Trash` = '1' "); break;
			case "restore": SendQuery ("update `system_template` set `Trash` = '0' where `Id` in ($itemID) "); break;
		}
		
	}
?>		
