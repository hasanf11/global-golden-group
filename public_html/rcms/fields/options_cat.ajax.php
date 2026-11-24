<?php
	include_once('connect.php');
	
	$nid = GetPost("nid");
	$Value = GetPost('Value');
	$default = (int)GetPost('default');
	if ( $default != 0 )
	{
		$arr = db_array(" select name, id from `datatable` where id = '{$default}' ", '');
		echo $arr[0]['name'];
		exit();
	}
	
	$arr = db_array(" select name, id from `datatable` where name like '%$Value%' and categoryid = '{$nid}' ");
	foreach ( $arr as $nid => $row )
	{
		echo "<div class='s-item' data-value='{$nid}'>{$row['name']}</div>";
	}
?>