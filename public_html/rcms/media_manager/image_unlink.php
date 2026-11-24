<?php
include_once('connect.php');

$id = GetPost('id');
$imgId = GetPost('imgId');
$type = GetPost('type');

switch ($type) {
	case 'article':{
		SendQuery ("delete from media_relation where mediafilesid = '$imgId' and datatableid = '$id'");		
		break;
	}
	case 'category':{
		SendQuery ("delete from media_relation_cat where mediafilesid = '$imgId' and categoryid = '$id'");
		break;
	}
}
?>