<?php 
	include_once('connect.php');
	
	$ajaxType=GetPost('ajaxType');
	
	if($ajaxType=='logIn')
	{
		$nUser=GetPost('username');
		$nPass=md5(GetPost('password').'Allah');
		
		$q = "select * from `users` where `username` like '$nUser'";
		$res=SendQuery($q, false);
		$row=Fetch($res);
		
		if (@$row['password'] == $nPass)
		{
			Set_User_Session($row['id'], true);
			echo json_encode(array("result"=>"1", "userId"=>$row['id']));
		}
		else
		{
			echo json_encode(array("result"=>"0"));
		}
		
	}
	else if($ajaxType=='logOut')
	{
		session_destroy();
		echo json_encode(array("result"=>"1"));
	}
?>