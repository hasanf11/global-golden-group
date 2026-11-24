<?php
include_once('connect.php');

$str_cfile=@$_GET['itemID'];
if(empty($str_cfile)){

	$str_cfile=@$_POST['itemID'];
}
if(!empty($str_cfile))
{
	echo "select filetype, original from media_files where id in({$str_cfile})";
	$result0=SendQuery ("select filetype, original from media_files where id in(".$str_cfile.")");
	while($row0=mysqli_fetch_array($result0))
	{
		$filetype0=$row0['filetype'];
		$original0=$row0['original'];
		if($filetype0>1 and $filetype0<6)
		{
			if($original0!='')
				@unlink('../../sitesdata/media_file/'.$original0);
		}
		elseif($filetype0==1)
		{
			if($original0!='')
				@unlink('../../sitesdata/media_orig/'.$original0);
		}
	}
	$result_del=SendQuery ("delete from media_files where id in(".$str_cfile.")");
	$result_del=SendQuery ("delete from media_relation where mediafilesid in(".$str_cfile.")");
	$result_del=SendQuery ("delete from media_relation_cat where mediafilesid in(".$str_cfile.")");
}

?>