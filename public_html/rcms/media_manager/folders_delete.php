<?php
	include_once('connect.php');
	
	$itemId=@$_GET['itemID'];
	
	
	$result=SendQuery ("select id from media_folders where parent='$itemId'");
	if(mysqli_affected_rows($db)>0)
	echo 'Delete failed, because this folder contains child';
	else
	{
		$result=SendQuery ("select id from media_files where folderid='$itemId'");
		if(mysqli_affected_rows($db)>0)
		echo 'Delete failed, because this folder contains files';
		else
		{
			$result_del=SendQuery ("delete from media_folders where id='$itemId'");	
		}
	}
	
?>