<?php 
ob_start();
$maxTime = 60 * 60 * 24 * 100;
ini_set('session.cookie_lifetime', $maxTime);
ini_set('session.gc_maxlifetime', $maxTime);

if (!session_id()) session_start();
include_once ("connect.php");
$TableUser = 'users';

	//set cookie lifetime for 100 days (60sec * 60mins * 24hours * 100days)

$SessionTimeOut = ini_get("session.gc_maxlifetime");

	//maybe you want to precise the save path as well
	//ini_set('session.save_path', '/home/yoursite/sessions');

$mUserId = -1;
$mUserName = "";
$mUserType = "";
$mUserLevel = "";
$mUserTypeId = "";
$mUserImg = "";
$mkeepOnline = "";
$m_fb_Token = "";
$mUserLastSeen = "";

Set_Fill_Session();

function Set_User_Session($xUserId, $xKeepOnline)
{
	global $TableUser;
	
	$q = "select users.*, usertype.name 'UserType'
	from `{$TableUser}`
	left join usertype on  users.typeid=usertype.id 
	where users.`id` = '$xUserId'";
	$res=SendQuery($q);
	$row=Fetch($res);
	
	$_SESSION['keep'] = $xKeepOnline;
	$_SESSION['UserId'] = $row['id'];
	$_SESSION['UserName'] = @$row['username'];
	$_SESSION['UserType'] = @$row['UserType'];
	$_SESSION['UserTypeId'] = @$row['typeid'];
	$_SESSION['UserLevel'] = @$row['Level'];
	$_SESSION['fb_access_token'] = (string)@$row['FacebookId'];
	$_SESSION['LAST_ACTIVITY'] = time();
	
	Set_Fill_Session();
}

function Set_Fill_Session()
{
	global $mUserId, $mUserName, $mUserType, $mUserLevel, $mUserTypeId, $mkeepOnline, $mUserImg, $m_fb_Token, $mUserLastSeen;
	
		$nkeep = true; // Test_Session_TimeOut();
		
		if ($nkeep)
		{
			$mUserId = (int) @$_SESSION['UserId'];
			$mUserName = (string) @$_SESSION['UserName'];
			$mUserType = (string) @$_SESSION['UserType'];
			$mUserLevel = (int) @$_SESSION['UserLevel'];
			$mUserTypeId = (int) @$_SESSION['UserTypeId'];
			$mUserImg = (string) @$_SESSION['UserImg'];
			$mkeepOnline = (bool) @$_SESSION['keep'];
			$m_fb_Token = (string) @$_SESSION['fb_access_token'];
			$mUserLastSeen = (string) @$_SESSION['LAST_ACTIVITY'];
		}
		
		if ( @$mUserName == "" ) $mUserName = "Guest";
		if ( @$mUserTypeId == 99 ) $mUserType = "Super";
		
	}
	
	function Test_Session_TimeOut()
	{
		$nUserId = (int) @$_SESSION['UserId'];
		$nUserLastSeen = @$_SESSION['LAST_ACTIVITY'];
		$nUserKeepOnline = (bool)@$_SESSION['keep'];
		
		if ($nUserId == 0) return false;
		if ($nUserKeepOnline) return true;
		
		if (time() - $mUserLastSeen > 1800)
		{
			// last request was more than 30 minutes ago
			session_unset();     // unset $_SESSION variable for the run-time 
			session_destroy();   // destroy session data in storage
			
			return false;
		}
		
		$_SESSION['LAST_ACTIVITY'] = time(); // update last activity time stamp	
		return true;
	}
	
	?>