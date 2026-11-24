<?php
include_once('connect.php');
$name = GetPost('SaveName');
$sitesdata = "../".$sitesdata;

$FileType_Image=".jpg,.jpeg,.png,.gif";
$FileType_Video=".ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2";
$FileType_Document=".pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key";


$arr_uploadfiles=uploadFile('file', 'jpg,jpeg,gif,png',$sitesdata.'media_orig/');

$i=0;
$files = [];
foreach($arr_uploadfiles as $upval)
{
	$ext = ".".pathinfo($upval, PATHINFO_EXTENSION);
	if(in_array($ext,explode(",", $FileType_Image))){
		$uploadtype = 1;
	}
	else if(in_array($ext,explode(",", $FileType_Video))){
		$uploadtype = 5;
	}
	else if(in_array($ext,explode(",", $FileType_Document))){
		$uploadtype = 2;
	}
	else {
		$uploadtype = 6;
	}
	if((strstr($upval, 'Error!')==false))
	{	
		$filetitle=substr($upval,0,strripos($upval,'.'));

		$originalName=$upval;
		if($uploadtype == 1 || $uploadtype == 5 || $uploadtype == 2){

			$result1=SendQuery ("insert into media_files (folderid, name, description,filetype,original) 
				value ('1', '$filetitle', '0','$uploadtype','$originalName')");
		}
		$files = InsertId();
		$i++;
	}
}

echo json_encode(['res'=>1, 'files'=>$files]);
?>