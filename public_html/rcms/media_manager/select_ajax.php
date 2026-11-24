<?php
	include_once('connect.php');
	$draws = 25;
	$d=0;
	if(!empty(GetPost('draw'))){
		$d = GetPost('draw');
	}
	$search = GetPost('q');
	$draw = $d * $draws;
	$value = GetPost('val');
	$folder = (int)GetPost('folder');
	
	//if ( $folder == 0 ) $folder = 1;
	if ( $value == "" ) $value = "0";
	$values = explode (",", $value);
	
	function media_data($row, $root="")
	{
		$name = "unnamed";
		$img = "media_manager/images/attachfile.png";
		switch ( (int)$row['filetype'])
		{
			// case 1: $img = resizeimg('../../sitesdata/media_orig/'.$row['original'],'../../sitesdata/media_resize/',100, 100); break;
			case 1: $img = '../../sitesdata/media_orig/'.$row['original']; $name = $row['original']; break;
			
			case 2:
			{
				if($ext=='doc')			{ $img = "media_manager/images/word.png";	$name = "word"; }
				elseif($ext=='docx')	{ $img = "media_manager/images/word.png";	$name = "word"; }
				elseif($ext=='pdf')		{ $img = "media_manager/images/pdf.png";	$name = "pdf"; }
				elseif($ext=='txt')		{ $img = "media_manager/images/text.png";	$name = "text"; }
				elseif($ext=='html')	{ $img = "media_manager/images/html.png";	$name = "html"; }
				elseif($ext=='xls') 	{ $img = "media_manager/images/excel.png";	$name = "excel"; }
				elseif($ext=='xlsx')	{ $img = "media_manager/images/excel.png";	$name = "excel"; }
				
				break;
			}
			
			case 3: break;
			case 4: $img = "media_manager/images/soundfile.png"; $name = "sound"; break;
			case 5: $img = "media_manager/images/videofile.png"; $name = "video"; break;
			case 6:
			{
				$embed=$row['embed'];
				if($embed!='')
				{
					$copylink=$embed;
					
					$array = explode('=',$embed);
					$array1=explode('&',@$array[1]);
					$link=@$array1[0];
					$embed=$link;
				}
				
				$name = "youtube";
				$img = "http://img.youtube.com/vi/{$embed}/default.jpg";
				break;
			}
			
		}
		
		return [$name, $img];
	}
	
	$all = "";
	$folder1 = "";
	$limit = " limit {$draw}, {$draws} ";
	$data = [];
	if ( $search == "" )
	{
		// selected
		$res = SendQuery(" select * from `media_files` where id in ({$value}) order by id desc, pos {$limit} ");
		while ( $row = Fetch($res) )
		{
			list ($name, $img) = media_data($row);
			$raw = [];
			$raw['id'] = $row['id'];
			$raw['name'] = $name;
			$raw['file'] = $img;
			$raw['active'] = 1;
			
			$data[] = $raw;
		}
		
		$draw += count($data);
		$draws -= count($data);
		$all = "id not in ({$value}) and ";

		$folder1="";
		if($folder!='')
		$folder1 = " folderid='{$folder}' and ";
	}
	
	// not selected
	$limit = " limit {$draw}, {$draws} ";
	$res = SendQuery(" select * from `media_files` where {$folder1} {$all} name like '%{$search}%' order by id desc, pos {$limit} ");
	while ( $row = Fetch($res) )
	{
		list ($name, $img) = media_data($row);
		$raw = [];
		$raw['id'] = $row['id'];
		$raw['name'] = $name;
		$raw['file'] = $img;
		$raw['active'] = in_array($row['id'], $values) ? 1 : 0;
		
		$data[] = $raw;
	}
	
	echo json_encode($data, JSON_FORCE_OBJECT);
?>