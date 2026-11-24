<?php 
require_once 'rcms/connect.php';
if(!empty($_POST)){
	$id = $_POST["id"];
	$type = $_POST["type"];
	switch ($type) {
		case 'type':
			switch ($id) {
				case '1':
				$catid = GetCatSpecial("diplomas");
				break;
				case '2':
				$catid = GetCatSpecial("courses");
				break;
			}
			$html = "";
			$catdata = FindCatData($catid);
			foreach ($catdata as $id => $arr) {
				$html.= '<li val="'.$id.'">'.$arr["name"].'</li>';
			}
			echo $html;
			break;
		case 'typename':
			$articles = findArticle($id);
			$catname = GetCatData($id)["name"];
			$html="";
			if (!empty($articles)) {
				foreach ($articles as $id => $arr) {
					$html.= '<li val="'.$id.'">'.$arr["name"].'</li>';
				}
			}
			else{
				$html = '<li val="'.$id.'">'.$catname.'</li>';
			}
			echo $html;
			break;
	}
	
	// $name=[];
	// foreach ($articles as $id => $arr) {
	// 	$name[]=$id.'|'.$arr["name"];
	// }
	// die(implode(",", $name));
}
?>
