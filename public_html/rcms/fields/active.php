<?php
	include_once('connect.php');
	if(isset($_GET['itemID']))
	$id=$_GET['itemID'];
	else
	die($nopermission); 
	
	if(isset($_GET['func']))
	$func=$_GET['func'];
	else
	die($nopermission); 
	
	if(isset($_GET['sVALUE']))
	$value=$_GET['sVALUE'];
	else
	die($nopermission); 
?>
<?php
	require_once('connect.php'); 
	require_once('../phpfunctions.php'); 
	
	switch ($func)
	{
		case "Active": SendQuery ("update `system_fields` set Active='$value' where id='$id'"); break;
		case "multilang": SendQuery ("update `system_fields` set MultiLang='$value' where id='$id'"); break;
		case "ShowColumn": SendQuery ("update `system_fields` set ShowColumn='$value' where id='$id'"); break;
	}
	
	Create_fieldsFile("../");
	
?>