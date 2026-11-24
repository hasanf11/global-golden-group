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
	
	$arr_type=array();
	$result=SendQuery (" select * from includetype" );
	while($row=mysqli_fetch_array($result)) $arr_type[$row['id']]=$row['name'];
	
	$extQ = $trash==1 ? ' and m.active=0' : ' and m.active=1';
	if($folderId!='') $extQ .= ' and mfo.id='.$folderId;
	
	$arrData=getSelectBoxTree1('media_folders', $id=0, $lanid=0, $withoutFirst=0, $selectedId=0, $getArr=1, $orderBy=" id ");
	foreach($arrData['id'] as $k => $id)
	{
		$row = [];
		$row['id'] = $id;
		$row['name'] = $arrData['name'][$k];
		
		$fileNb=0;
		$result0=SendQuery ("select id from  media_files where folderid='$id' and active=1");
		$fileNb=mysqli_affected_rows($db);
		$row['files'] = '<a href="?page=media_manager&subpage=files&folderId='.$id.'" class="btn fa fa-file" style="min-width:80px; border:1px solid #aaa"> '.$fileNb.'</a>';
		
		$row['operator'] = '<button type="button" class="btn btn-danger fa fa-times" name="delete" onclick="deleteITEM(\''.$row['name'].'folders_delete.php\',\''.$id.'\');"></button>
							<a href="?page=media_manager&subpage=editfolder&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>';
		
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