<?php
	function getLangVar($var, $lanId)
	{
		global $db;
		
		$result=SendQuery ("select translation, name 
		from enum_lang_general elg
		left join enum_lang_detail eld
		on enumId=elg.id and languageId=$lanId 
		where special='$var'");
		if(mysqli_affected_rows($db)>0)
		{
			$row=mysqli_fetch_assoc($result);
			if($row['translation']!='')
			return htmlspecialchars_decode($row['translation']);
			else
			return htmlspecialchars_decode(($row['name']));
		}
	}
	
?>