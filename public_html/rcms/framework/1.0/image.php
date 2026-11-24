<?php
//get media files related to and Item ID
function GetMediaFiles($table, $id)
{
	global $db;

	if($table=='datatable')
	{
		$tableRelation="media_relation";
		$tableRelationId="datatableid";

	}
	elseif($table=='datacategory')
	{
		$tableRelation="media_relation_cat";
		$tableRelationId="categoryid";
	}

	$arrData=array();

	$result=SendQuery ("select mf.*
		from {$tableRelation} mr, media_files mf 
		where mr.mediafilesid=mf.id and mr.{$tableRelationId}={$id}");
	while($row=Fetch($result))
	{
		$arrData[]=$row; 
	}	
	return $arrData;
}

//get image view
function getImageView($filename,$id,$title) {
	$wall_image='<a href="sitesdata/catalogue/images/'.$filename.'" rel="lightbox[csleb'.$id.']" title="'.$title.'" target="_blank" ><img border="0" src="sitesdata/catalogue/thumb/'.$filename.'" height="50" style="padding:3px; float:left;  border: solid 1px #999; margin-right:3px"></a>';
	return $wall_image;	
}

function getPicture($table,$id) {
	global $db;

	$arrData=array();
	$result=SendQuery ("select mf.id 'id', mf.name 'name', mf.thumb 'thumb'
		from $table mr, media_files mf
		where mr.mediafilesid=mf.id and mr.datatableid='$id' and mf.filetype=1");
	while($row=mysqli_fetch_assoc($result))
	{
		$arrData['id']=$row['id'];
		$arrData['name']=$row['name']; 
		$arrData['thumb']=$row['thumb']; 
	}	
	return $arrData;
}

// $table == 1 in datatable, 0 in datacategory;
function getmediaImg($id=0,$table=1,$selected=0,$w=720,$h='') {
	global $db;
	$extra="";
	if($table==1)
	{
		$table1="media_relation";
		$table2="datatableid";
	}
	else
	{
		$table1="media_relation_cat";
		$table2="categoryid";
	}

	if($selected>1)
	{
		$extra.=" and pos='$selected' ";
	}

	$q = "select mf.original 'orig' from media_files mf, `$table1` mr where mf.active=1 and mr.`$table2`='$id' and mr.mediafilesid=mf.id and filetype=1 $extra";
	$result1=SendQuery ($q);
	if(mysqli_affected_rows($db)>0)
	{
		$row1=mysqli_fetch_assoc($result1);
		$orig=$row1['orig']; 
		$orig='sitesdata/media_orig/'.$orig;
		if($orig!='') {
			$newImg=resizeimg($orig,'sitesdata/media_resize/',$w,$h);
		}
		else {
			$newImg='';
		}
	}
	else {
		$newImg='';
	}
	return $newImg;
}

?>