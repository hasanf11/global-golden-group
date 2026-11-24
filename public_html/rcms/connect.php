<?php
include_once ("session.php");
include_once ("globalvars.php");
include_once ("framework/1.0/framework.php");

$DB_Name = "gggroup";
$DB_Username='root';
$DB_Password='root';

  $DB_Name = "gggroup_new";
  $DB_Username='gggroup_hsein';
  $DB_Password='Hsein123*+';

$db = new mysqli("localhost", $DB_Username, $DB_Password, $DB_Name);
mysqli_set_charset($db,"utf8");


date_default_timezone_set('Asia/Beirut');
$Website = 'http://'.$_SERVER['HTTP_HOST'].dirname($_SERVER['PHP_SELF']).'/';
$Get = $_SERVER['QUERY_STRING'];

$Lang = GetPost('lang');

if (empty($Lang)) {
	if(empty($_SESSION['app']['Lang'])) {	
		$Lang=1;
	}
	else {
		$Lang=$_SESSION['app']['Lang'];
	}
}
$_SESSION['app']['Lang'] = $Lang;

$DefImg = 'img/default.png';

// Create Folders for sitedatasub
$sitedata = __DIR__ .'/../sitesdata';
$sitedatasub = ['languages', 'media_orig', 'media_resize'];
if ( ! file_exists ($sitedata) ) mkdir ( $sitedata );
foreach ( $sitedatasub as $dir) {
	if ( ! file_exists ($sitedata."/".$dir) ) mkdir ( $sitedata."/".$dir );
}
?>