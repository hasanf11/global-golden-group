<?php include_once('connect.php'); ?>
<html>
<?php include('head.php'); ?>
<div id="absoluteDIV" style="position:fixed; display:none; top:50%; background:#FF9900; color:#FFFFFF; font-size:14px; padding:5px 10px; border-radius: 0 5px 5px 0; z-index:2"></div>
<?php
if($mUserId > 0)
{
	include('home.php');
}
else
{
	include('login.php');
}
?>
</html>