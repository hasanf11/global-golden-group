<?php
function getIdForSpecial($table, $spId) {
	global $db;

	$result=SendQuery ("select id from $table where special='$spId'");
	if(mysqli_affected_rows($db)>0)
	{
		$row=mysqli_fetch_assoc($result);
		return $row['id'];	
	}
	else
		return 0;
}

function getSpecialNb($table, $id) {
	global $db;

	$arr_special=array();
	$result=SendQuery ("select special, parent from ".$table." where id='$id'");
	if(mysqli_affected_rows($db)>0)
	{
		$row=mysqli_fetch_assoc($result);
		$parentCAT=$row['parent'];
		$arr_special[]= $row['special'];	
		while($parentCAT>1)
		{
			$resultcat1=SendQuery ("select parent, special from ".$table." where id='$parentCAT' ");
			$rowcat1=mysqli_fetch_assoc($resultcat1);
			$parentCAT=$rowcat1['parent'];
			$arr_special[]= $rowcat1['special'];	
		}
	}
	return $arr_special;	
}

function getIdOfSpecialCat($tablename,$specialnb,$lan=5) {
	global $db;

	$arr_cat=array();
	$specialnb=str_replace("","'",$specialnb);
	$result=SendQuery ("select id, name from ".$tablename." where special in ($specialnb) and languageId='$lan'");
	if(mysqli_affected_rows($db)>0)
	{
		$row=mysqli_fetch_assoc($result);
		$arr_cat['id']=$row['id'];
		$arr_cat['name']=$row['name'];	
	}
	return $arr_cat;
}

?>