<?php
if ( ! isset ($Table_Category) ) $Table_Category = 'datacategory';
if ( ! isset ($Table_Data) ) $Table_Data = 'datatable';

	//get list of ids from a specific Var Name
function getTable($table, $filter = "")
{
	$data = [];
	$filter = ( $filter == "" ? "" : " where {$filter} ");
	$q = "select * from `$table` {$filter} ";
	$res = SendQuery ($q);
	while ( $row = Fetch ($res) ) $data[$row['id']] = $row;

	return $data;
}

function getTableFirst($table, $filter = "")
{
	$data = [];
	$filter = ( $filter == "" ? "" : " where {$filter} ");
	$q = "select * from `$table` {$filter} ";
	$res = SendQuery ($q);
	$data = Fetch ($res);

	return $data;
}

function getSelectBoxTree1($table, $id=0, $lanid=0, $withoutFirst=0, $selectedId=0, $getArr=0, $orderBy=" pos , name", $exclude='', $include='', $xtrash=-1, $showAsTree=1) {
	global $db, $mUserTypeId;

	if ($table == "general_vars")
		$extra11 = ( $mUserTypeId == 99 ? "" : " and `NeedPermission` = '0' " );

	$arrid=array(); $arrname=array(); $arrlevel=array();
	$extra="";
	if($id==0)
		$extra=" where parent='$id' ".@$extra11;
	else
		$extra=" where id in ($id) ".@$extra11;

	if($lanid>0)
		$extra.=" and languageid='$lanid' ";	

	$extraExclude="";
	if($exclude!='')
		$extraExclude.=" and id not in($exclude) ";	

	if($include!='')
		$extraExclude.=" and id in ($include) ";	

	if($orderBy!='')
		$extraOrder=' order by '.$orderBy;
	else
		$extraOrder='';

	$ntrash = "";
	if ($xtrash > -1 ) $ntrash = " and `trash` = '$xtrash' ";

	$q = "select id, name from $table ".$extra." ".$extraExclude." ".$ntrash." ".$extraOrder;
	$result=SendQuery ($q);

	while($row=mysqli_fetch_array($result))
	{
		$arrid[]=$row['id'];
		$arrname[]=$row['name'];
		$arrlevel[]=0;
	}

	$i=0;
	$j=0;
	while($i<count($arrid))
	{
		$id=$arrid[$i];
		$result=SendQuery ("select id, name from $table where parent=$id ".@$extra11." ".$extraExclude." ".$ntrash." ".$extraOrder);
		if(mysqli_affected_rows($db)>0)
		{
			$j++;
			while($row=mysqli_fetch_array($result))
			{
				array_splice($arrid, $i+1, 0, $row['id']);
				array_splice($arrname, $i+1, 0, $row['name']);

				$key=array_search($id, $arrid);
				$keyvalue=$arrlevel[$key]+1;
				array_splice($arrlevel, $i+1, 0, $keyvalue);
			}
		}
		$i++;
	}
	if($withoutFirst>0)
	{
		array_splice($arrid,0,1);
		array_splice($arrname,0,1);
		array_splice($arrlevel,0,1);
	}
	$data='';
	$arrData=array();
	$arrstr=array('&#9632;','&#9633;','&#9679;','&#9675;','-');
	$j=0;
	while($j<count($arrid))
	{
		if($arrlevel[$j]<count($arrstr))
			$nbarrselect=$arrlevel[$j];
		else
			$nbarrselect=count($arrstr)-1;
		if($arrid[$j]==$selectedId)
			$slected='selected';
		else
			$slected='';
		$strselect=str_repeat("&nbsp;&nbsp;&nbsp;&nbsp;", ($arrlevel[$j]-$withoutFirst));

		if($getArr==0)
		{
			$fields='';
			if($table=='datacategory')
			{
				/*$q = "select systemp.FieldsId 'fields'
				from datacategory dc, system_template systemp 
				where dc.TemplateId=systemp.Id and dc.id=".$arrid[$j];*/
				$fieldsarr=array();
				$q="select sf.`Id` 'id'
				from `system_template_fields` stf, `system_fields` sf, `datacategory` dc
				where stf.`tempid`=dc.`TemplateId` and stf.`fieldid`=sf.`Id` and dc.`id`='$arrid[$j]'";
				$resultFields=SendQuery ($q);
				while($rowFields=Fetch($resultFields)){
					$fieldsarr[]=$rowFields['id'];	
				}
				$fields=implode(',', $fieldsarr);

			}
			$data.='<option value="'.$arrid[$j].'" fields="'.$fields.'" '.$slected.'>'.$strselect.$arrstr[($nbarrselect-$withoutFirst)].'&nbsp;'.$arrname[$j].'</option>';
		}
		else
		{	
			$arrData['id'][]=$arrid[$j];
			$arrData['name'][]=($showAsTree == 1 ? $strselect.$arrstr[($nbarrselect-$withoutFirst)].'&nbsp;' : "" ).$arrname[$j];
		}

		$j++;
	}

	if(count($arrData)<1)
		$arrData['id']=array();

	if($getArr==0)
		return $data;
	else
		return $arrData;
}

function getSelectBoxTree2($table, $id=0, $lanid=0, $withoutFirst=0, $selectedId=0, $getArr=0, $orderBy=" pos , name", $exclude='', $include='', $xtrash=-1, $showAsTree=1) {
	global $db, $mUserTypeId;

	if ($table == "general_vars")
		$extra11 = ( $mUserTypeId == 99 ? "" : " and `NeedPermission` = '0' " );

	$arrid=array(); $arrname=array(); $arrlevel=array();
	$extra="";
	if($id==0)
		$extra=" where parent='$id' ".@$extra11;
	else
		$extra=" where id in ($id) ".@$extra11;

	if($lanid>0)
		$extra.=" and languageid='$lanid' ";	

	$extraExclude="";
	if($exclude!='')
		$extraExclude.=" and id not in($exclude) ";	

	if($include!='')
		$extraExclude.=" and id in ($include) ";	

	if($orderBy!='')
		$extraOrder=' order by '.$orderBy;
	else
		$extraOrder='';

	$ntrash = "";
	if ($xtrash > -1 ) $ntrash = " and `trash` = '$xtrash' ";

	$q = "select * from $table ".$extra." ".$extraExclude." ".$ntrash." ".$extraOrder;
	$result=SendQuery ($q);

	while($row=mysqli_fetch_array($result))
	{
		$arrid[]=$row['id'];
		$arrname[]=$row['name'];
		$arrlevel[]=0;
	}

	$i=0;
	$j=0;
	while($i<count($arrid))
	{
		$id=$arrid[$i];
		$result=SendQuery ("select id, name from $table where parent=$id ".@$extra11." ".$extraExclude." ".$ntrash." ".$extraOrder);
		if(mysqli_affected_rows($db)>0)
		{
			$j++;
			while($row=mysqli_fetch_array($result))
			{
				array_splice($arrid, $i+1, 0, $row['id']);
				array_splice($arrname, $i+1, 0, $row['name']);

				$key=array_search($id, $arrid);
				$keyvalue=$arrlevel[$key]+1;
				array_splice($arrlevel, $i+1, 0, $keyvalue);
			}
		}
		$i++;
	}
	if($withoutFirst>0)
	{
		array_splice($arrid,0,1);
		array_splice($arrname,0,1);
		array_splice($arrlevel,0,1);
	}
	$data='';
	$arrData=array();
	$arrstr=array('&#9632;','&#9633;','&#9679;','&#9675;','-');
	$j=0;
	while($j<count($arrid))
	{
		if($arrlevel[$j]<count($arrstr))
			$nbarrselect=$arrlevel[$j];
		else
			$nbarrselect=count($arrstr)-1;
		if($arrid[$j]==$selectedId)
			$slected='selected';
		else
			$slected='';
		$strselect=str_repeat("&nbsp;&nbsp;&nbsp;&nbsp;", ($arrlevel[$j]-$withoutFirst));

		if($getArr==0)
		{
			$fields='';
			if($table=='datacategory')
			{
				/*$q = "select systemp.FieldsId 'fields'
				from datacategory dc, system_template systemp 
				where dc.TemplateId=systemp.Id and dc.id=".$arrid[$j];*/
				$fieldsarr=array();
				$q="select sf.`Id` 'id'
				from `system_template_fields` stf, `system_fields` sf, `datacategory` dc
				where stf.`tempid`=dc.`TemplateId` and stf.`fieldid`=sf.`Id` and dc.`id`='$arrid[$j]'";
				$resultFields=SendQuery ($q);
				while($rowFields=Fetch($resultFields)){
					$fieldsarr[]=$rowFields['id'];	
				}
				$fields=implode(',', $fieldsarr);

			}
			$data.='<option value="'.$arrid[$j].'" fields="'.$fields.'" '.$slected.'>'.$strselect.$arrstr[($nbarrselect-$withoutFirst)].'&nbsp;'.$arrname[$j].'</option>';
		}
		else
		{	
			$arrData['id'][]=$arrid[$j];
			$arrData['name'][]=($showAsTree == 1 ? $strselect.$arrstr[($nbarrselect-$withoutFirst)].'&nbsp;' : "" ).$arrname[$j];
		}

		$j++;
	}

	if(count($arrData)<1)
		$arrData['id']=array();

	if($getArr==0)
		return $data;
	else
		return $arrData;
}

function getTemplateLinkBySectionId($xId)
{
	$Table_Category="datacategory";
	$Table_template="system_template";

	$q = "select t.*
	from `$Table_Category` c, `$Table_template` t
	where c.id=$xId and c.TemplateId=t.id";
	$res = SendQuery ($q);
	$row = Fetch ($res);

	return $row;
}


function getInfoById($xTable, $xId)
{
	$q = "select *
	from `$xTable`
	where id=$xId";
	$res = SendQuery ($q);
	$row = Fetch ($res);

	return $row;
}

function GetSectionBySpecial($xSpecial, $filter = "")
{
	global $Table_Category;

	$data = [];
	$SpecialId = getGVAR($xSpecial, 1);

	if( count($SpecialId) > 0 )
	{
		$SpecialId = $SpecialId['id'][0];

		$res = SendQuery ("select * 
			from `$Table_Category` 
			where `special` like '%\"{$SpecialId}\"%'
			{$filter}");
		while($row = Fetch ($res))
		{
			$data[0][] = $row;

			$res1 = SendQuery ("select * 
				from `$Table_Category`
				where parent={$row['id']}
				{$filter}");

			while ( $row1 = Fetch ($res1) ) 
				$data[$row1['id']] = $row1;
		}
	}

	return $data;
}

function GetSectionById($xId, $filter = "")
{
	global $Table_Category;

	$data = [];

	$res = SendQuery ("select * 
		from `$Table_Category` 
		where `id` = '{$xId}'
		{$filter}");
	while($row = Fetch ($res))
	{
		$data[0][] = $row;

		$res1 = SendQuery ("select * 
			from `$Table_Category` 
			where parent='{$xId}'
			");

		while ( $row1 = Fetch ($res1) ) 
			$data[$row1['id']] = $row1;
	}
	return $data;
}

function GetArticleBySectionSpecial($xSpecial, $filter = "")
{
	global $Table_Category, $Table_Data;

	$data = [];
	$SpecialId = GetGvarBySpecial($xSpecial);

	if( count($SpecialId) > 0 )
	{
		$SpecialId = $SpecialId[0]['id'];

		$res = SendQuery ("select * 
			from `$Table_Category` 
			where `special` like '%\"{$SpecialId}\"%' ");

		while($row = Fetch ($res))
		{
			$data[0][] = $row;
			$cId = $row['id'];

			$res1 = SendQuery ("select * 
				from `$Table_Data` 
				where `categoryid` = '$cId' 
				{$filter}");

			while ( $row1 = Fetch ($res1) )
				$data[$row['id']] = $row1;
		}
	}

	return $data;
}

function GetArticleBySectionId($sectionId, $filter = "")
{
	global $Table_Category, $Table_Data;

	$data = [];

	$q = "select * from `$Table_Category` where `id` = '{$sectionId}' ";
	$res = SendQuery ($q);

	$srow = Fetch ($res);
	$data[0] = $srow;

	$filter = ( $filter == "" ? "" : " and {$filter} ");
	$q = "select * from `$Table_Data` where `categoryid` = '$sectionId' and active = 1 {$filter} 
	order by pos, id desc";
	$res = SendQuery ($q);
	while ( $row = Fetch ($res) )
		$data[$row['id']] = $row;

	return $data;
}

function GetTableFirstBySpecial($xSpecial, $filter = "")
{
	global $Table_Category, $Table_Data;

	$data = [];
	$SpecialId = getGVAR($xSpecial, 1);
	if( count($SpecialId) > 0 )
	{
		$SpecialId = $SpecialId['id'][0];

		$q = "select * from `$Table_Category` where `special` like '%\"{$SpecialId}\"%' ";
		$res = SendQuery ($q);

		$srow = Fetch ($res);
		$cId = $srow['id'];

		$filter = ( $filter == "" ? "" : " and {$filter} ");
		$q = "select * from `$Table_Data` where `categoryid` = '$cId' and active = 1 {$filter}";
		$res = SendQuery ($q);
		$data = Fetch ($res);
	}

	return $data;
}


function SaveMediaIds($filesIds, $x=[]) {
	global $Id;

	var_dump($_REQUEST['img_name']);

	$y['Delete'] = true;
	$y['Update'] = true;
	$y['Insert'] = true;
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	if($filesIds != '') {
		$ArrAll = [];

		$res=SendQuery("select mediafilesid from media_relation where datatableid='$Id'");
		while ($row=Fetch($res)) {
			$ArrAll[]=$row['mediafilesid'];
		}

		$arr_insertfiles = explode(',',$filesIds);
		array_unique($arr_insertfiles);

		$ArrSelect = array_intersect($arr_insertfiles, $ArrAll);

		$ArrDelete = array_diff($ArrAll, $arr_insertfiles);
		$ArrUpdate = array_intersect($arr_insertfiles,$ArrSelect);
		$ArrInsert = array_diff($arr_insertfiles,$ArrSelect);

		if ($y['Insert']) {
			foreach($ArrInsert as $value) {
				if($value != '') {
					$name = @$_REQUEST['img_name'][$value];
					SendQuery ("insert into media_relation (datatableid, mediafilesid, name) value ('$Id','$value', '{$name}')");
				}
			}
		}

		if ($y['Delete']) {
			if (count($ArrDelete)>0) {
				$DeleteIds = implode(',', $ArrDelete);
				SendQuery("delete from media_relation where mediafilesid in ($DeleteIds) and datatableid='$Id'");
			}
		}

		if ($y['Update']) {	
			foreach ($ArrUpdate as $value) {
				$name = @$_REQUEST['img_name'][$value];
				SendQuery ("update media_relation set name='$name' where datatableid='$Id' and mediafilesid='$value'");
			}
		}
	}
	else {
		SendQuery("delete from media_relation where datatableid='$Id'");
	}
}
?>