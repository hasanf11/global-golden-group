<?php
	include_once("../connect.php");
	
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
		
		switch($func)
		{
			case "trash": SendQuery ("update `system_fields` set `Trash` = '1' where `Id` = '$itemID' "); break;
			case "restore": SendQuery ("update `system_fields` set `Trash` = '0' where `Id` = '$itemID' "); break;
			case "delete": DeleteField($itemID); break;
			case "deleteall":
			$res = SendQuery ("select * from `system_fields` where `Trash` = '1' ");
			while ( $row = mysqli_fetch_assoc($res) )
			{
				$itemID = $row['Id'];
				DeleteField($itemID);
			}
			break;
		}
		
	}
	
	function DeleteField($xId)
	{
		global $db;
		$arrField = ["id", "name", "categoryid", "pos", "viewnb", "date", "userid", "active", "trash", "description"];
		
		$col_name = "";
		$q = "select * from `system_fields` where `Id` = '$xId' ";
		$res = SendQuery ($q);
		if ( mysqli_affected_rows($db)>0 )
		{
			$row = mysqli_fetch_assoc ($res);
			$col_name = $row['ColumnName'];
		}
		if ( $col_name == "" ) die ("Delete failed, can't find field name [{$xId}]");
		if ( in_array( strtolower($col_name) , $arrField) ) die ("Delete failed, can't modify original columns.  [{$xId}]");
		
		SendQuery ("delete from `system_fields` where `Id` = '$xId' ");
		//SendQuery ("ALTER TABLE `datatable` DROP COLUMN `{$col_name}` ");
		
		$arr_lang = [];
		$q = "select * from `language` ";
		$res=SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			$name = $col_name;
			if ($row['tag'] != "") $name .= '__'.$row['tag'];
			
			SendQuery ("ALTER TABLE `datatable` DROP `{$name}` ", false);
		}
		
	}
	
?>