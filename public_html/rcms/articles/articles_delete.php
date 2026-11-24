<?php include_once('connect.php'); ?>
<?php
	$err=0;
	
	if(isset($_GET['itemID']))
	$itemID=$_GET['itemID'];
	else
	$err++;
	
	if($err>0)
	echo 'Delete failed, Please inform the admin about this failure';
	else
	{	
		$result=SendQuery ("delete from datatable where id in ($itemID)");
		//delete media files
		$result0=SendQuery ("delete from media_relation where datatableid in ($itemID)");
		//delete special
		$result0=SendQuery ("delete from dataspecial_detail where dataid in ($itemID)");
	}
?>		
