<?php 
require_once 'rcms/connect.php';
$email = GetArticleSpecial("to");
$y['To']=$email["name"];
$y['From']=GetPost("email");
$y['course']=GetPost("course");
$y['phone']=GetPost("phone");
$y['name']=GetPost("name");
$y['birthdate']=GetPost("birthdate");
$xMsg=GetPost("mssg");

$msg=
'<html>

<head>
<meta http-equiv="Content-Language" content="en-us">
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<title>'.$y['course'].'</title>
</head>

<body>

<div align="center">
<table border="1" cellpadding="10" style="border-collapse: collapse">
<tr valign="top" align="left">
<td>Name:</td>
<td>'.$y['name'].'</td>
</tr>
<tr valign="top" align="left">
<td>phone:</td>
<td>'.$y['phone'].'</td>
</tr>
<tr valign="top" align="left">
<td>Birthdate:</td>
<td>'.$y['birthdate'].'</td>
</tr>
';
	// foreach ($xMsg as $K => $V) {
		// <td style="color: #FFFFFF; background-color: #003366" valign="top" align="left"><font face="Tahoma">'.$K.':</font></td>
$msg.='<tr>
<td valign="top" align="left">'.$xMsg.'</td>
</tr>';
	// }

$msg.='</table>
</div>

</body>

</html>
';
$headers  = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-type: text/html; charset=utf-8' . "\r\n";
$headers .= "From: ".$y['From']. "\r\n";

if(@mail($y['To'], $y['course'], $msg, $headers)){
	echo '<script>alert("message sent")</script>';
}
else{
	echo '<script>alert("message failed")</script>';
}
?>