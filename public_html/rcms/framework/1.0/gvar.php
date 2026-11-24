<?php
//get list of ids from a specific Var Name
function getGVAR($special,$withFirst=0, $orderBy=" order by pos, id desc") {
	global $db;
	
	$arrid=array();
	
	$extra = "";
	if ($withFirst == 1)
		$extra = " or id = (select id from general_vars where var='$special' and var!='' and trash=0 limit 0, 1	) ";
	
	$q="select *
	from general_vars 
	where trash=0 and parent=(select id from general_vars where var='$special' and var!='' and trash=0 limit 0, 1)
	".$extra." ".$orderBy;
	
	$result=SendQuery ($q);
	while($row=Fetch($result))
	{
		$arrid['id'][]=$row['id'];
		$arrid['name'][]=$row['name'];
		$arrid['var'][]=$row['var'];
		$arrid['ids'][$row['id']]=$row;
	}
	return $arrid;
}

function GetGvarBySpecial($special, $filter="") {
	global $db;
	
	$data=[];

	$result=SendQuery ("select *
		from general_vars 
		where var='{$special}'
		{$filter}");

	$row=Fetch($result);
	$data[0]=$row;

	$result=SendQuery ("select *
		from general_vars 
		where parent={$row['id']} {$filter}");
	while($row=Fetch($result))
	{
		$data[$row['id']]=$row;
	}

	return $data;
}

//get list of ids from a specific id
function getGVAR_Id($xId)
{
	global $db;
	
	$arrid=array();
	$q = "
	select
	id, name, var 
	from
	general_vars 
	where
	parent='$xId'
	order by
	pos, id desc";
	$result=SendQuery ($q);
	while($row=mysqli_fetch_assoc($result))
	{
		$arrid['id'][]=$row['id'];
		$arrid['name'][$row['id']]=$row['name'];
		$arrid['var'][$row['id']]=$row['var'];
	}
	return $arrid;
}

//get list of ids from a specific id
function getGVarId_Var($xName)
{
	global $db;
	
	$q = "select id from `general_vars` where `var`='{$xName}' ";
	$result=mysqli_query($db,$q) or die(mysqli_error($db));
	$row=mysqli_fetch_assoc($result);
	return $row['id'];
}

//get list of ids from a specific id
function getGVarName_Id($xId)
{
	global $db;
	
	$q = "select name from general_vars where id='$xId' ";
	$result=SendQuery ($q);
	$row=mysqli_fetch_assoc($result);
	return $row['name'];
}

?>