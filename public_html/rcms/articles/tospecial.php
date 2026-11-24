<?php
	include_once('connect.php');
	$nopermission='Sorry, No permission to open this page';
	
	if(isset($_GET['dataid']))
	$dataid=$_GET['dataid'];
	else
	die($nopermission); 
	
	if(isset($_GET['checkid']))
	$checkid=$_GET['checkid'];
	else
	die($nopermission); 
	
	if(isset($_GET['value']))
	$value=$_GET['value'];
	else
	die($nopermission); 

	require_once('connect.php'); 
	
	$result=SendQuery ("delete from dataspecial_detail where dataid='$dataid' and dataspecialid='$checkid'");
	$result=SendQuery ("insert into dataspecial_detail (dataid, dataspecialid, active) values ('$dataid', '$checkid', '$value')");
	
?>