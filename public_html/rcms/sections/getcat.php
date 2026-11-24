<?php
	include_once('connect.php');
	
	$r='<select name="scat" id="scat" class="form-control">
	<option value="0">Select Parent</option>';
	
	$selectedLan=@$_GET['lanid'];
	$seleted=@$_GET['seleted'];
	$r.= getSelectBoxTree1('datacategory',0,$selectedLan,0,$seleted); 
	
	$r.='</select>';
	
	echo json_encode(array("result" => $r));
?>