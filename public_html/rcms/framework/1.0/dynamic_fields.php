<?php
	function Create_fieldsFile($link="")
	{
		global $db;
		$arr = [];
		$q = "select * from `system_fields` where `Active` = '1' ";
		$res = SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			$arr[$row['Id']] = $row;
		}
		
		$arr1 = [];
		$arrType = getGVAR('Select_Options');
		if(isset($arrType['var']))
		{
			foreach ($arrType['var'] as $k => $v)
			{
				$opt_id = $arrType['id'][$k];
				
				$arrType1 = getGVAR($v);
				if (isset ($arrType1['name']))
				foreach ($arrType1['name'] as $kk => $vv)
				{
					$val_id = $arrType1['id'][$kk];
					$arr1[$opt_id][$val_id] = $vv;
				}
			}
		}
		
		global $db;
		$arr2 = [];
		$q = "select * from `datatable` where `Active` = '1' order by `categoryid` ";
		// $res = SendQuery ($q);
		// while ( $row = mysqli_fetch_assoc($res) )
		// {
			// $nId = $row['id'];
			// $nCatId = $row['categoryid'];
			// if ( ! is_array ( @$arr2[$nCatId] ) ) $arr2[$nCatId] = [];
			
			// $arr2[$nCatId][$nId] = $row;
		// }
		
		//$myfile = fopen($link."js/fields.js", "w+");
		
		$txt = "var Fields_DB_JSON = ".json_encode($arr).";\n";
		$txt .= "\tvar Options_DB_JSON = ".json_encode($arr1).";\n";
		// $txt .= "\tvar OptionsCat_DB_JSON = ".json_encode($arr2).";\n";
		//fwrite($myfile, $txt);
		
		//fclose($myfile);	
		
		return $txt;
	}
	
	function Create_languagesFile($link="")
	{
		global $db;
		$arr = [];
		$q = "select * from `language` where `active` = '1' ";
		$res = SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			$arr[$row['id']] = $row;
		}
		
		//$myfile = fopen($link."js/languages.js", "w+");
		
		$txt = "Langs_DB_JSON = ".json_encode($arr).";\n";
		//fwrite($myfile, $txt);
		//fclose($myfile);
		
		return $txt;
	}
	
	// ALTER TABLE `datatable` ADD `namer` text NOT NULL DEFAULT ''
	function Create_field_Multilang($xField)
	{
		global $db;
		
		$q = "select * from `language` where `active` = '1' ";
		$res = SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			if ( @$row['tag'] != "" )
			{
				$name = $xField."__".@$row['tag'];
				
				if(ColExist('datatable',$name)==false)
				{
					$q = "ALTER TABLE `datatable` ADD `$name` text NULL";
					@SendQuery ( $q);
				}
			}
			
		}
		
	}
	
	function Create_lang_Multilang($tag)
	{
		global $db;
		
		$q = "select * from `system_fields` where `Active` = '1' and `MultiLang` = '1' ";
		$res = SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			if ( $tag != "" )
			{
				$name = @$row['ColumnName']."__".$tag;
				
				if(ColExist('datatable',$name)==false)
				{
					$q = "ALTER TABLE `datatable` ADD `$name` text NULL";
					@SendQuery ($q);
				}
			}
			
		}
		
		// Static System_Fields
		$arr_static = ['name', 'description'];
		foreach ( $arr_static as $k => $v )
		{
			if ( $tag != "" )
			{
				$name = $v."__".$tag;

				if(ColExist('datatable',$name)==false )
				{
					$q = "ALTER TABLE `datatable` ADD `$name`  text NULL";
					@SendQuery ( $q);
				}
			}
			
		}
		
		// Static Section_Fields
		$arr_static = ['name', 'seo-desc', 'full-desc'];
		foreach ( $arr_static as $k => $v )
		{
			if ( $tag != "" )
			{
				$name = $v."__".$tag;
				
				if(ColExist('datacategory',$name)==false)
				{
				$q = "ALTER TABLE `datacategory`  ADD `$name` text NULL";
				@SendQuery ( $q);
			}
			}
			
		}
		
		// Static GlobalVars_Fields
		$arr_static = ['name', 'description'];
		foreach ( $arr_static as $k => $v )
		{
			if ( $tag != "" )
			{
				$name = $v."__".$tag;
				
				if(ColExist('general_vars',$name)==false)
				{
					$q ="ALTER TABLE `general_vars`  ADD `$name` text NULL";
					@SendQuery ( $q);
				}
			}
		}
		
		// Static MEDIA_FILES
		$arr_static = ['name', 'description'];
		foreach ( $arr_static as $k => $v )
		{
			if ( $tag != "" )
			{
				$name = $v."__".$tag;
				
				if(ColExist('media_files',$name)==false)
				{
					$q ="ALTER TABLE `media_files`  ADD `$name` text NULL";
					@SendQuery ( $q);
				}
			}
		}
	}
	
	function Mysql_Update_Multilang($xTable, $xId, $xFields)
	{
		global $db;
		
		foreach ($xFields as $FieldName => $FieldValue)
		{
			$xFields[$FieldName] = ['MultiLang'=>1];
		}
		
		// Get All Active Languages
		$arr_lang = [];
		$q = "select * from `language` where `active` = '1' ";
		$res=SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			$arr_lang[$row['id']] = $row;
		}
		
		// Get dynamic fields From Table
		$q = "select * from `system_fields` ";
		$res=SendQuery ( $q);
		while ( $row = mysqli_fetch_assoc($res) )
		{
			$xFields[$row['Name']] = $row;
		}
		
		
		// Fill dynamic fields by language
		$QueryField = [];
		$postField = @$_REQUEST['fields'];
		foreach ($xFields as $name => $row)
		{
			if ( ! isset( $postField[$name] ) ) continue;
			
			if ($row['MultiLang'] == 1)
			{
				foreach ($arr_lang as $LangId => $LangRow)
				{
					$LangName = $name;
					if ($LangRow['tag'] != "") $LangName .= '__'.$LangRow['tag'];
					
					$QueryField[$LangName] = $postField[$LangName];
				}
			}
			else
			{
				$QueryField[$name] = $postField[$name];
			}
			
		}
		
		// var_dump ($QueryField);
		
		if (count ($QueryField) == 0) return [];
		
		// Create Query
		$fields_arr = [];
		foreach ($QueryField as $k => $v)
		{
			if (is_array($v)) $v = json_encode (htmlspecialchars($v, ENT_QUOTES));
			if ($v == "" or $v == "null" or $v == "'null'") $vv = "null"; else $vv = "'$v'";
			$fields_arr[] = "`$k` = $vv";
		}
		
		// Mysql update dynamic fields
		$fields_str = implode (", ", $fields_arr);
		$q = "update `$xTable` set {$fields_str} where `id` =  '$xId' ";
		$res = SendQuery ( $q);
		
		return $QueryField;
	}
	
?>