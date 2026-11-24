<?php
	include_once('connect.php');
	$TableName = 'datacategory';
	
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
	$search1 = $search!="" ? " and name like '%{$search}%' ":"";
	
	$OptionSpecial = "<option value='-1'></option>";
	$arr_Special = @getGVAR("ArticlesSpecial")['ids'];
	if ( is_array ($arr_Special) )
	foreach ($arr_Special as $k => $v)
	{
		$OptionSpecial .= "<option value='{$k}' name='{$v['name']}'>{$v['name']}</option>";
	}
	
	$data = array();
	$arrstr=array('&#9632;','&#9633;','&#9679;','&#9675;','-');
	if($trash==1 or $search1!= "")
	{
		$q = " select * from `$TableName` where trash='{$trash}' {$search1} order by id desc limit {$start}, {$length} ";
		$res=SendQuery($q);
		while($row=Fetch($res))
		{
			$data[$row['id']] = $row;
		}
	}
	else
	{
		getTree();
	}
	
	function getTree($pid=0,$index=0)
	{
		global $arrstr, $data;
		$nname = str_repeat("&nbsp;", $index*5).$arrstr[$index]."&nbsp;";
		$index = ++$index < count($arrstr) ? $index : 0 ;
		
		$q = " select * from `datacategory` where trash='0' and parent='{$pid}' order by pos asc ";
		$res=SendQuery($q);
		while($row=Fetch($res))
		{
			$row['name'] = $nname.$row['name'];
			$data[] = $row;
			getTree($row['id'], $index);
		}
	}
	
	$OptionSpecial = "<option value='-1'></option>";
	$arr_Special = @getGVAR("SectionSpecial")['ids'];
	if ( is_array ($arr_Special) )
	foreach ($arr_Special as $k => $v) {
		$OptionSpecial .= "<option value='{$k}' name='{$v['name']}'>{$v['name']}</option>";
	}
	
	$data1 = [];
	foreach($data as $raw)
	{
		$id = $raw['id'];
		
		// position
		$raw['pos'] = '<input type="number" id="pos" fileid="'.$id.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.$raw['pos'].'"/>';
		
		// articles in section
		$result0=SendQuery ("select id from datatable where categoryid='$id' and active=1");
		$fileNb=mysqli_affected_rows($db);
		$raw['files'] = '<a href="?page=articles&subpage=view&sId='.$id.'" class="btn fa fa-file" style="min-width:80px; border:1px solid #aaa"> '.$fileNb.'</a>';
		
		// media in section
		$result0=SendQuery ("select id from  media_relation_cat where categoryid='$id'");
		$allother=mysqli_affected_rows($db);
		$raw['media'] = '<button id="files'.$id.'" myid="'.$id.'" class="btn btn-primary form-control mediaManagerBtn" style="color:#FFF !important" type="button" id="'.$id.'" value="Media">'.$allother.'</button>';
		
		// special data
		$special_data='';
		$res=SendQuery ("select ds.specid 'specid', gv.name 'name' 
		from `datacategory_special` ds, `general_vars` gv 
		where catid='$id' and ds.specid=gv.id");
		while($row1=Fetch($res))
		{
			$sid=$row1['specid'];
			$name=$row1['name'];
			
			$special_data .= "<div class='secial-box' sid='$sid' rid='$id'>$name<i sid='$sid' rid='$id' class='fa fa-times special-remove' style='color:tomato'></i></div>";
			
		}
		
		// special data html
		$raw['special'] = '
		<div class="special-handler">
			<div class="collector collector-'.$id.'">'.$special_data.'</div>
			<div>
				<i class="fa fa-plus special-edit" rid="'.$id.'"></i>
				<select class="SelectSpecial hide" rid="'.$id.'">'.$OptionSpecial.'</select>
			</div>
		</div>';
		
		// operations
		if ($trash == 1)
		{
			$operations = "<div><button type='button' class='btn btn-primary fa fa-recycle restoreFile' itemId='$id' title='Restore'></button></div>";
			$operations .= "<div><button type='button' class='btn btn-danger fa fa-times deleteFile' trash='1' itemId='$id'></button></div>";
		}
		else
		{
			$operations = "<div><a href='?page=sections&subpage=new&id=$id' class='btn btn-info fa fa-pencil'></a></div>";
			$operations .= "<div><button type='button' class='btn btn-danger fa fa-trash deleteFile' trash='0' itemId='$id'></button></div>";
		}
		$raw['operator'] = $operations;
		
		$data1[] = $raw;
	}
	
	$q = " select * from `$TableName` where trash='{$trash}' ";
	$result=SendQuery ($q);
	
	$table = [];
	$table['draw'] = $draw;
	$table['data'] = $data1;
	$table['recordsTotal'] = $db->affected_rows;
	$table['recordsFiltered'] = $db->affected_rows;
	echo json_encode($table);
?>