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
	
	switch ($func)
	{
		case "active": SendQuery ("update `general_vars` set `NeedPermission`='$value' where id='$id'"); break;
	}
	
?>