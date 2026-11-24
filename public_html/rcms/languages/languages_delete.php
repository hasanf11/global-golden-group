<?php
	include_once('connect.php');
	$err=0;
	
	if(isset($_GET['itemID']))
	$itemID=$_GET['itemID'];
	else
	$err++;
	
	if($err>0)
	{
		echo 'Delete failed, Please inform the admin about this failure';
	}
	else
	{
		$result=SendQuery ("select * from language where id=$itemID");
		if(mysqli_affected_rows($db)>0)
		{
			$row=mysqli_fetch_array($result);
			$pic=$row['flag'];
			
			if($pic!='')
			if(file_exists('../'.$sitesdata.'languages/'.$pic))
			unlink('../'.$sitesdata.'languages/'.$pic);
			
			$result=SendQuery ("delete from language where id='".$itemID."'");
		}
		
		Create_languagesFile();
	}
?>		
