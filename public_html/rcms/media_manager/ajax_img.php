<?php
include_once('connect.php');

$field = (int)GetPost('field');
$article = (int)GetPost('article');

$data = [];
$res = SendQuery("
	select
	t.*,
	tt.id rid,
	tt.default,
	tt.name name1,
	tt.field_id field_id
	from
	`media_files` t
	left join
	`media_relation` tt
	on
	t.id = tt.mediafilesid
	where
	
	tt.datatableid = {$article}
	");
while ( $row = Fetch($res) )
{
	list ($name, $img) = media_data($row, 'rcms');
	if ( $row['name1'] != "" ) $name = $row['name1'];
	
	$raw = [];
	$raw['id'] = $article;
	$raw['image_id'] = $row['id'];
	$raw['name'] = $name;
	$raw['file'] = $img;
	$raw['rid'] = $row['rid'];
	$raw['field_id'] = $row['field_id'];
	$raw['default'] = $row['default'];
	
	$data[$row['id']] = $raw;
}

function media_data($row, $root="")
{
	$name = "unnamed";
	$img = "media_manager/images/attachfile.png";
	switch ( (int)$row['filetype'])
	{
			// case 1: $img = resizeimg('../../sitesdata/media_orig/'.$row['original'],'../../sitesdata/media_resize/',100, 100); break;
		case 1: $img = '../sitesdata/media_orig/'.$row['original']; $name = $row['original']; break;
		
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

echo json_encode($data, JSON_FORCE_OBJECT);
?>