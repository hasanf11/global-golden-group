<?php
	include_once('connect.php');
	
	$id = (int)GetPost('img_id');
	$name = GetPost('name');
	$default = GetPost('default');
	if ( $id <= 0 ) exit();
	
	if ( $name != "" )
	{
		$res = SendQuery(" update `media_relation` set name = '{$name}' where id = {$id} ");
	}
	
	if ( $default != "" )
	{
		$res = SendQuery(" select * from `media_relation` where id = {$id} ");
		$row = Fetch($res);
		
		$res = SendQuery(" update `media_relation` set `default` = 0 where datatableid = {$row['datatableid']} and field_id = {$row['field_id']} ");
		$res = SendQuery(" update `media_relation` set `default` = 1 where id = {$id} ");
	}
	
	echo '{"res": 1}';
?>