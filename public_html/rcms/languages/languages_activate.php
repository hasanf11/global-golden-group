<?php
	include_once('connect.php');
	if(isset($_GET['itemID']))
	$id=$_GET['itemID'];
	else
	die($nopermission); 
	
	if(isset($_GET['sVALUE']))
	$value=$_GET['sVALUE'];
	else
	die($nopermission); 
	
	$result=SendQuery ("update language set active='$value' where id='$id'");
	
	//Create_languagesFile();
	
	if ( $value == 1 )
	{
		$q = "select * from language where id='$id'";
		$res=SendQuery ( $q);
		$row = mysqli_fetch_assoc($res);
		
		Create_lang_Multilang($row['tag']);
	}
	
?>