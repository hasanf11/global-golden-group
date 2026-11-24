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
	
	$q = " select * from enum_lang_general order by id desc limit {$start}, {$length} ";
	
	$data = [];
	$result=SendQuery ($q);
	while($row=mysqli_fetch_assoc($result))
	{
		$id=$row['id'];
		$row['check'] = "<input type=checkbox class='check' id='{$id}' value='{$id}'>";
		$row['operator'] = '<button type="button" class="btn btn-danger fa fa-times" name="delete" onclick="deleteITEM(\'vtranslation/vtranslation_delete.php\',\''.$id.'\')"></button>
							<a href="?page=vtranslation&subpage=edit&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>';
		
		$data[] = $row;
	}
	
	$q = " select * from enum_lang_general order by id desc ";
	
	$result=SendQuery ($q);
	
	$table = [];
	$table['draw'] = $draw;
	$table['data'] = $data;
	$table['recordsTotal'] = $db->affected_rows;
	$table['recordsFiltered'] = $db->affected_rows;
	echo json_encode($table);
?>