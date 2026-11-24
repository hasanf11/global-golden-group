<?php
include_once('connect.php');

$folderId = GetPost('folderId');
$extraURL = GetPost("extra");
$formid = (int)GetPost('formid');
$viewid = GetPost('viewid');
$pageid = GetPost('pageid');
$itemid = GetPost('pitemid');
$relation = GetPost('r');
$trash = (int)GetPost('trash');

$aColumns = GetPost('columns');
$order = GetPost('order');
$search = @GetPost('search')['value'];
$start = (int)GetPost('start');
$length = (int)GetPost('length');
$draw = (int)GetPost('draw');
$arrselected = GetPost('arrselected');
$arr0=explode(',',$arrselected );
$arr_type=array();
$result=SendQuery (" select * from includetype" );
while($row=mysqli_fetch_array($result)) $arr_type[$row['id']]=$row['name'];

$extQ = $trash==1 ? ' and m.active=0' : ' and m.active=1';
if($folderId!='') $extQ .= ' and mfo.id='.$folderId;

$sel="";
if(!empty($arrselected)){
	$sel = "FIELD(m.id,".$arrselected.") desc,";
}
$q = "
select
m.id 'id',
mfo.name folder,
m.name 'name',
m.filetype 'filetype',
m.original 'original',
m.downloadnb 'downloadnb',
m.viewnb 'viewnb',
m.date 'date',
m.embed 'embed',
mfo.name 'filename',
m.pos 'pos'
from
media_files m,
media_folders mfo
where
m.folderid=mfo.id
{$extQ}
order by
$sel
id desc
limit
{$start}, {$length} ";

$data = [];
$result=SendQuery ($q);
while($row=mysqli_fetch_assoc($result))
{
	$id=$row['id'];
	$name=$row['name'];
	$filetype=$row['filetype'];
	$original=$row['original'];
	$pos=$row['pos'];
	$date=$row['date'];

	$ext='';
	$extPos=strrpos($original,'.');
	if($extPos!==false) $ext=substr($original,$extPos+1);

	$copylink='';
	$embed=$row['embed'];

	$thumb_preview='
	<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
	</a>';

	if($filetype==1 and $original!='')
	{
		$w=''; $h='50';
		$image_path = "../sitesdata/";
		$newImg=resizeimg("../{$image_path}media_orig/{$original}","../{$image_path}media_resize/",$w,$h);
		$newImg = substr($newImg, 3);
		$thumb_preview='<a class="thumbBox" href="../sitesdata/media_orig/'.$original.'" rel="lightbox[mediafile'.$id.']">
		<img border="1" src="'.$newImg.'" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$website.'sitesdata/media_orig/'.$original;

	}
	elseif($filetype==2 and $original!='')
	{
		$icon='attachfile.png';

		if($ext=='doc' or $ext=='docx')
			$icon='word.png';
		elseif($ext=='pdf')
			$icon='pdf.png';
		elseif($ext=='txt')
			$icon='text.png';
		elseif($ext=='html')
			$icon='html.png';
		elseif($ext=='xls' or $ext=='xlsx')
			$icon='excel.png';

		$thumb_preview='<a class="thumbBox" class="thumbBox" href="../sitesdata/media_orig/'.$original.'" rel="lightbox[mediafile'.$id.']">
		<img border="1" src="media_manager/images/'.$icon.'" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$website.'sitesdata/media_file/'.$original;
	}
	elseif($filetype==4 and $original!='')
	{
		$thumb_preview='<a class="thumbBox" href="#"  onclick="popUpWindow(\'sitesdata/media_file/'.$original.'\', \'\',420,315)" rel="lightbox[mediafile'.$id.']">
		<img border="1" src="media_manager/images/soundfile.png" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$website.'sitesdata/media_file/'.$original;
	}
	elseif($filetype==5 and $original!='')
	{
		$thumb_preview='<a class="thumbBox" href="sitesdata/media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
		<img border="1" src="media_manager/images/videofile.png" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$website.'sitesdata/media_file/'.$original;
	}
	elseif($filetype==6 and $embed!='')
	{

		$thumb_preview='<a class="thumbBox" class="thumbBox" href="#"  onclick="popUpWindow(`media_manager/video.php?link='.$embed.'&filetype='.$filetype.'`,``,``)">
		<img border="1" src="'.$row['original'].'" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$embed;
	}
	elseif($filetype==7)
	{
		$thumb_preview='<a class="thumbBox" class="thumbBox" href="#"  onclick="popUpWindow(`media_manager/video.php?link='.$embed.'&filetype='.$filetype.'`,``,``)">
		<img border="1" src="'.$row['original'].'" style="height:50px" title="'.$name.'" >
		</a>';

		$ext = '';

		$copylink = $embed;
	}
	elseif($original!='')
	{
		$thumb_preview='<a class="thumbBox" class="thumbBox" href="../sitesdata/media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
		<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
		</a>';

		$copylink=$website.'sitesdata/media_file/'.$original;
	}

	$checked='';
	$checkNB=0;
	if(@$arrselected!='')
	{
		if(array_search($id,$arr0)!==false)
		{
			$checked=' checked';
			$checkNB=1;
		}
	}

	$row['check'] = '<span class="hide">'.$checkNB.'</span><input type=checkbox class="check" id="cfile'.$id.'" name="cfile'.$id.'" value="'.$id.'" '.$checked.' onclick="clickcheched(\''.$id.'\', this.checked)">';
	$row['Preview'] = $thumb_preview;
	$row['Extension'] = $ext;
	$row['Type'] = $arr_type[$filetype];
	$row['pos'] = '<span class="hide">'.$pos.'</span><input type="number" id="pos" fileid="'.$id.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.$pos.'">';
	$row['operator'] = '';
	$row['operator'] .= ' <button class="btn fa fa-link" type="button" data-clipboard-text="'.$copylink.'"></button>';
	$row['operator'] .= ' <button type="button" class="btn btn-danger fa fa-times deleteFile" trash="'.$trash.'" itemId="'.$id.'"></button>';

	if($trash==0) $row['operator'] .= ' <a href="?page=media_manager&subpage=edit'.$extraURL.'&id='.$id.'"><button type="button" class="btn btn-info"><i class="fa fa-pencil"></i></button></a>';
	if($trash==1) $row['operator'] .= ' <button type="button" class="btn btn-primary fa fa-recycle restoreFile" itemId="'.$id.'" title="Restore"></button>';

	$data[] = $row;
}

$result=SendQuery (" select * from media_files m, media_folders mfo where m.folderid=mfo.id {$extQ} ");

$table = [];
$table['draw'] = $draw;
$table['data'] = $data;
$table['recordsTotal'] = $db->affected_rows;
$table['recordsFiltered'] = $db->affected_rows;
echo json_encode($table);
?>