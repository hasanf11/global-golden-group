<?php
function GetPost($xName) {
	$val = @$_REQUEST[$xName];
	
	return GetPostArr ( $val );
}

function GetPostArr($xName) {
	global $db;
	
	if ( is_array ($xName) )
	{
		$nArr = Array();
		foreach ($xName as $k => $v)
		{
			$nArr[$k] = GetPostArr($v);
		}
		
		return $nArr;
	}
	else
	{
		return $db->real_escape_string($xName);
	}
}

?>