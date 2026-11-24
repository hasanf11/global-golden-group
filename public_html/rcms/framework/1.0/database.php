<?php
	$db_show_query = 0;
	
	function ColExist($xTable, $xCol)
	{
		$q = "SHOW COLUMNS FROM `$xTable` LIKE '$xCol'";
		$res=SendQuery ($q);
		
		return RowsCount($res);
	}
	
	function RowsCount($xRes)
	{
		if ($xRes == null or $xRes=='0') return false;
		return ($xRes!==false ? $xRes->num_rows : false);
	}
	
	function SendQuery($xQuery, $die = true)
	{
		global $db, $db_show_query;
		
		if ( $db_show_query == 1 )
		{
			var_dump ($xQuery);
			$db_show_query = 0;
		}
		
		$res = $db->query($xQuery);
		
		if ( $res === false ) die ( EchoError() );
		return $res;
	}
	
	function Fetch($xRes)
	{
		if ( RowsCount($xRes) ) return $xRes->fetch_assoc();
		
		return false;
	}
	
	function InsertId()
	{
		global $db;
		return $db->insert_id;
	}
	
	function EchoError()
	{
		global $db;
		
		$backtrace = debug_backtrace();
		$backtrace['mysql'] = mysqli_error($db);
		var_dump($backtrace);
	}
	
	function db_array($q, $xKey = 'id')
	{
		$arr = [];
		$res = SendQuery ($q);
		// if ( $res === false ) die ( EchoError() );
		
		while ( $row = Fetch($res) ) {
			if ( @$row[$xKey] != "" ) {
				$key = $row[$xKey];
				$arr[$key] = $row;
			}
			else {
				$arr[] = $row;
			}
		}
		return $arr;
	}
	
	function db_list($q, $xData='name', $xKey = 'id')
	{
		$arr = [];
		$res = SendQuery ($q, false);
		if ( $res === false ) die ( EchoError() );
		
		while ( $row = Fetch($res) )
		{
			if ( @$row[$xKey] != "" )
			{
				$key = $row[$xKey];
				$arr[$key] = @$row[$xData];
			}
			else
			{
				$arr[] = @$row[$xData];
			}
		}
		
		return $arr;
	}
	
	function db_list_str($q, $xData='name')
	{
		$arr = [0];
		$res = SendQuery ($q, false);
		if ( $res === false ) die ( EchoError() );
		
		while ( $row = Fetch($res) )
		{
			$k = @$row[$xData];
			if ( $k != "" )	$arr[] = $k;
		}
		
		return implode(',', $arr);
	}
	
	function db_first($q, $xFunc="") // todo: limit 0,1
	{
		$qq = strtolower($q);
		$qq = strpos($qq, " limit ");
		if ( $qq === false ) $q .= " limit 0,1 ";
		$arr = db_array ($q, '');
		return count($arr) > 0 ? $arr[0] : [];
	}
	
	function db_count($q)
	{
		global $db_Counts;
		$res = SendQuery ($q);
		return $db_Counts;
	}
	
?>