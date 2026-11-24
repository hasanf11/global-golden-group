<?php 
require_once 'rcms/connect.php';
if(!empty($_POST)){
	$id = $_POST["id"];
	$catid = GetCatSpecial("portfolio");
	$articles = findArticle($catid, ["Where" => " and courseid = {$id}"]);
	$name=[];
	foreach ($articles as $id => $arr) {
		$name[]=$id.'|'.$arr["name"];
	}
	die(implode(",", $name));
}
?>
