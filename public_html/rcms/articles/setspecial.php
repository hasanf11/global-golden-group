<?php
include_once('connect.php');

$rid=(int)@$_GET['rid'];
$name=@$_GET['name'];
$type=@$_GET['type'];
$sid=@$_GET['sid'];

$pid = getGVarId_Var('ArticlesSpecial');
$res = SendQuery ("select * from `general_vars` where `name` like '$name' and `parent`='$pid' and `trash`='0'");
if ( RowsCount($res)>0 ) {
	$row=Fetch($res);
	$sid=$row['id'];
}

switch ($type)
{
	case "add": {
		if( $sid=='' ) {
			SendQuery ("insert into `general_vars` (`name`, `var`, `parent`, `NeedPermission`) values ('$name', '$name', '$pid', '0') ");
			$sid=InsertId();
		}

		$res1=SendQuery("select `id` from `datatable_special` where `dataid`='$rid' and `specid`='$sid'");
		if(RowsCount($res1)==0) {
			SendQuery ("insert `datatable_special` (`dataid`, `specid`) values ('$rid', '$sid')");
			echo $sid;
		}
		break;
	}
	case "del": {
		SendQuery ("delete from `datatable_special` where `dataid`='$rid' and `specid`='$sid'");
		break;
	}
}

?>