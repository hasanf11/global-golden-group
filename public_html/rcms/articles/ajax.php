<?php
	include_once('connect.php');
	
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
	$search1 = $search!="" ? " and d.name like '%{$search}%' ":"";
	
	$sId = GetPost('sId');
	$extra = ($sId != '') ? " and dd.id in(".$sId.") " : " and dd.id not in (24, 38)";
	
	$OptionSpecial = "<option value='-1'></option>";
	$arr_Special = @getGVAR("ArticlesSpecial")['ids'];
	if ( is_array ($arr_Special) )
	foreach ($arr_Special as $k => $v)
	{
		$OptionSpecial .= "<option value='{$k}' name='{$v['name']}'>{$v['name']}</option>";
	}
	
	$q = "
		select
			d.*,
			dd.name 'categoryName'
		from
			datacategory dd,
			`datatable` d
		where
			d.categoryid=dd.id
			{$extra} and
			d.trash='{$trash}'
			{$search1}
		order by
			d.id desc
		limit
			{$start}, {$length} ";
	
	$data = [];
	$result=SendQuery ($q);
	while($row=mysqli_fetch_assoc($result))
	{
		$nid = $row['id'];
		
		$row['check'] = "<input type=checkbox class='check' id='{$nid}' value='{$nid}'>";
		$row['Position'] = '<span class="hide">'.$row['pos'].'</span><input type="number" class="pos" fileid="'.$nid.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.$row['pos'].'">';
		
		// Publish
		if($trash==0)
		{
			$toactive=$row['active'];
			$checkedactive=($toactive==1 ? 'checked' : '');
			$isActive = $toactive==1?'active':'';
			$row['publish'] = "<span class='hide'>{$isActive}</span><input type='checkbox' onclick=\"activateITEM('articles/articles_activate.php','{$nid}',this.checked)\" {$checkedactive} >";
		}
		
		// media
		$result0=SendQuery (" select id from media_relation where datatableid='{$nid}' ");
		$allother=mysqli_affected_rows($db);
		$row['media'] = "<button id='files-{$nid}' myid='{$nid}' class='btn btn-primary form-control mediaManagerBtn' style='color:#FFF !important' type='button' value='Media'>{$allother}</button>";
		
		// operator
		$row['operator'] = '';
		if(@$mUserTypeId!='' and @$mUserTypeId!=0) $row['operator'] = ' <button type="button" class="btn btn-danger fa fa-times deleteFile" trash="'.$trash.'" itemId="'.$nid.'"></button>';
		if($trash==1) $row['operator'] .= ' <button type="button" class="btn btn-primary fa fa-recycle restoreFile" itemId="'.$nid.'" title="Restore"></button>';
		if($trash==0) $row['operator'] .= '<a href="?page=articles&subpage=edit&id='.$nid.'&sId='.$sId.'" class="btn btn-info fa fa-pencil"></a>';
		
		// Special
		$special_data = '';
		$res=SendQuery ("select ds.specid 'specid', gv.name 'name' from `datatable_special` ds, `general_vars` gv where ds.dataid='$nid' and ds.specid=gv.id");
		while($row1=Fetch($res)) $special_data .= "<div class='secial-box' sid='{$row1['specid']}' rid='{$nid}'>{$row1['name']}<i sid='{$row1['specid']}' rid='{$nid}' class='fa fa-times special-remove' style='color:tomato'></i></div>";
		$row['Special'] = "<div class='special-handler'><div class='collector collector-{$nid}'>{$special_data}</div><div><i class='fa fa-plus special-edit' rid='{$nid}'></i><select class='SelectSpecial hide' rid='{$nid}'>{$OptionSpecial}</select></div></div>";
		
		// add more columns
		// foreach ($ShowColumnArr as $k => $v)
		// {
			// $name = $v['ColumnName'];
			// $val = $row[$name];
			// switch ( $v['Type'] )
			// {
				// //Option
				// case 8:
				// case 9:
				// case 10: $row[$name] = getGVarName_Id($val); break;
				
				// default: break;
			// }
			
		// }
		
		$data[] = $row;
	}
	
	$q = "
		select
			d.*,
			dd.name 'categoryName'
		from
			datacategory dd,
			`datatable` d
		where
			d.categoryid=dd.id
			{$extra} and
			d.trash='{$trash}'
		order by
			d.id desc ";
	
	$result=SendQuery ($q);
	
	$table = [];
	$table['draw'] = $draw;
	$table['data'] = $data;
	$table['recordsTotal'] = $db->affected_rows;
	$table['recordsFiltered'] = $db->affected_rows;
	echo json_encode($table);
?>