<?php
/* id:'3' => get category by id
parent:'3' => get categories has parent = 3
special:'klm' => get categories by special = klm
tag:'lebanon' => get categories has tag lebanon
tags:{'lebanon',...} => get categories has tags = lebanon, ...
tree:'0' => get tree node categories begin when parent = 0
search:'klm' => find categories has name, desc word 'klm'
GetCategoryRow()
GetArticleRow() */

/* translate data arr !(needs rework)!*/
function trans($x = [])
{
	global $Lang;
	$y['data'] = '';
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$q = "select tag from language where id='$Lang'";
	$res = SendQuery($q);
	$row = Fetch($res);
	// var_dump($y);
	if (!empty($row)) {
		if (is_array($y['data'])) {
			foreach ($y['data'] as $Id => $Arr) {
				if (is_array($Arr)) {
					foreach ($Arr as $k => $v) {

						$pos = strpos($k, '__' . $row['tag']);
						if ($pos > 0) {
							$taglen = strlen('__' . $row['tag']);
							$klen = strlen($k);
							$remlen = $klen - $taglen;

							if (!empty($v)) {
								$k2 = substr($k, 0, $remlen);
								$y['data'][$Id][$k2] = $v;
							}
						}
					}
				} else {
					$pos = strpos($Id, '__' . $row['tag']);
					if ($pos > 0) {

						// echo $Id;
						$taglen = strlen('__' . $row['tag']);
						$klen = strlen($Id);
						$remlen = $klen - $taglen;

						if (!empty($Arr)) {
							$k2 = substr($Id, 0, $remlen);
							$y['data'][$k2] = $Arr;
						}
					}
				}
			}
		}
	}

	return $y['data'];
}
function GetTrans($xSpecial, $xLang = "")
{
	global $Lang;

	if (empty($xLang)) {
		$xLang = $Lang;
	}

	if ($xSpecial > 0) {
		$Extra = "id='$xSpecial'";
	} else {
		$Extra = "special='$xSpecial'";
	}

	$q = "select id,name
	from enum_lang_general
	where $Extra";
	$res = SendQuery($q);
	if ($row = Fetch($res)) {
		$Id = $row['id'];
		$Trans = $row['name'];

		$q1 = "select translation
		from enum_lang_detail
		where enumId='$Id' and languageId='$xLang'";
		$res1 = SendQuery($q1);
		if ($row1 = Fetch($res1)) {
			$Trans = $row1['translation'];
		}
	}

	$Trans = (!empty($Trans)) ? $Trans : '';

	return $Trans;
}
/* return ( category with images and tags ) from category table with id = xId */
function GetCatData($xId = 0, $x = [])
{
	$y['Child'] = false;
	$y['Single'] = true;
	$y['Col'] = '';
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	if (empty($xId)) {
		$xId = 0;
	}

	$q = "select dc.*, st.Design 
	from datacategory dc
	left join system_template st
	on dc.TemplateId=st.id
	where dc.id in ($xId) and dc.active=1";
	$Data = db_array($q);
	foreach ($Data as $Id => $Arr) {
		$Data[$Id]['Media'] = FindMedia($Id, 2);
		$Data[$Id] += GetImg($Data[$Id]['Media']);
		$Data[$Id]['Tags'] = GetCatTags($Id);

		$q1 = "select count(id) 'total' from datatable where categoryid = $Id";
		$Data[$Id]['articles'] = db_array($q1, '')[0]['total'];

		$q1 = "select count(mf.id) 'total'
		from media_files mf, media_relation mr, datatable dt
		where mf.filetype in (5,6) and mr.mediafilesid=mf.id and mr.datatableid=dt.id and dt.categoryid='$Id'";
		$Data[$Id]['videos'] = db_array($q1, '')[0]['total'];

		$q1 = "select count(mf.id) 'total'
		from media_files mf, media_relation mr, datatable dt
		where mf.filetype in (1) and mr.mediafilesid=mf.id and mr.datatableid=dt.id and dt.categoryid='$Id'";
		$Data[$Id]['photos'] = db_array($q1, '')[0]['total'];

		if ($y['Child']) {
			$Data[$Id]['Sub'] = FindCatData($Id);
		} else {
			$Data[$Id]['Sub'] = '';
		}

		if ($y['Single']) {
			$Data = $Data[$Id];
		}
		if (!empty($y['Col'])) {
			$Data = @$Data[$y['Col']];
		}
		break;
	}

	return $Data;
}

/* return ( category tags ) from datacategory_tags table with catid = xId */
function GetCatTags($xId = 0, $x = [])
{
	$y['Where'] = "";
	$y['Order'] = "";
	$y['Limit'] = "";
	$y['Type'] = "array";
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$q = "select t.id 'id', t.name 'name'
	from general_vars t, datacategory_tags dct
	where dct.catid in ($xId) and t.id=dct.tagid {$y['Where']}
	{$y['Order']}
	{$y['Limit']}";
	$Data = db_array($q);

	$Dat = [];
	foreach ($Data as $Id => $Arr) {
		$Dat[] = $Arr['id'];
	}

	switch ($y['Type']) {
		case 'array': {
				$Data = $Dat;
				break;
			}
		case 'string': {
				$Data = implode(',', $Dat);
				if (empty($Data)) {
					$Data = 0;
				}
				break;
			}
	}

	return $Data;
}

/* return categories has tagid = xId */
function FindCatTags($xId = 0, $x = [])
{

	if (empty($xId)) {
		$xId = 0;
	}

	$y['Type'] = "string";
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$q = "select catid 
	from datacategory_tags 
	where tagid in ($xId)
	group by catid";
	$Data = db_array($q);

	$Dat = [];
	foreach ($Data as $Id => $Arr) {
		$Dat[] = $Arr['catid'];
	}
	switch ($y['Type']) {
		case 'array': {
				$Data = $Dat;
				break;
			}
		case 'string': {
				$Data = implode(',', $Dat);
				break;
			}
	}
	return $Data;
}

/* return all categories has parentid = xId */
function FindCatData($xId, $x = [])
{
	$Data = [];

	$y['Where'] = "";
	$y['Order'] = "order by pos, name";
	$y['Limit'] = "";
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$res = db_array("select id
		from datacategory
		where parent in ('$xId') and active=1 
		{$y['Where']}
		{$y['Order']}
		{$y['Limit']}");

	foreach ($res as $Id => $row) {
		$Data += GetCatData($Id, ['Single' => false, 'Child' => true]);
	}
	$Data = trans(['data' => $Data]);
	return $Data;
}

/* return all categories mark by xSpecial ( Id | Name ) */
function GetCatSpecial($xSpecial = 0, $x = [])
{
	$Data = [];

	$y['All'] = "";
	$y['ShowQuery'] = false;

	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	if ($xSpecial === 0 || $xSpecial > 0) {
		$SpecId = $xSpecial;
	} else {
		$q = "select id 
		from general_vars
		where var='$xSpecial'";
		$res = SendQuery($q);
		if ($row = Fetch($res)) {
			$SpecId = $row['id'];
		} else {
			$SpecId = 0;
		}
	}
	$q = "select dcs.catid 'catid'
	from datacategory_special dcs, datacategory dc
	where specid='$SpecId' and dc.active=1 and dc.id=dcs.catid";
	$res = SendQuery($q);
	if ($y['All'] == 'arr' or $y['All'] == 'list') {
		while ($row = Fetch($res)) {
			$Data[] = $row['catid'];
		}
		if ($y['All'] == 'list') {
			$Data = implode(',', $Data);
		}
	} elseif ($row = Fetch($res)) {
		$Data = $row['catid'];
	} else {
		$Data = 0;
	}
	if ($y['ShowQuery'] == true) {
		var_dump($q);
	}
	return $Data;
}

/* return all data about article by xId */
function GetArticleData($xId = 0, $x = [])
{
	if (empty($xId)) {
		$xId = 0;
	}
	$y['ShowQuery'] = false;
	$y['Where'] = "";
	$y['Order'] = "order by pos, id desc";
	$y['Limit'] = "limit 0,99999";
	$y['Single'] = true;
	$y['Col'] = '';
	$y = array_replace($y, $x);
	$q = "select *
	from datatable
	where id in ($xId) {$y['Where']}
	{$y['Order']}
	{$y['Limit']}";
	if ($y['ShowQuery']) {
		var_dump($q);
	}
	$Data = db_array($q);
	foreach ($Data as $Id => $Arr) {
		$Data[$Id]['Media'] = FindMedia($Id, 1);
		$Data[$Id] += GetImg($Data[$Id]['Media']);

		$Data[$Id]['categoryName'] = GetCatData($Arr['categoryid'], ['Col' => 'name']);

		if ($y['Single']) {
			$Data = $Data[$Id];
		}
	}
	if (!empty($y['Col'])) {
		$Data = @$Data[$y['Col']];
	}
	$Data = trans(['data' => $Data]);
	return $Data;
}

/* return all articles by category id */
function FindArticle($xCatId = 0, $x = [])
{
	$Data = [];

	$y['Where'] = "";								/* mysql where (has to start with "and")*/
	$y['Order'] = "order by dt.pos, dt.id desc";	/* mysql order */
	$y['Limit'] = "limit 0,99999";					/* mysql limit */
	$y['showQuery'] = false;						/* var_dumps main query */
	$y['single'] = false;							/* if true return in key of ids */
	$y['media'] = '';								/* search for media_file filetype [video, photo, image] */
	$y['spec'] = '';								/* datatable special for article */

	$y = array_replace($y, $x);

	if (empty($xCatId)) {
		$xCatId = 0;
	}

	$from = "";
	$where = "";

	switch ($y['media']) {
		case 'video': {
				$from .= ", media_files mf, media_relation mr";
				$where .= " and mf.filetype in (5,6,7) and mr.mediafilesid=mf.id and mr.datatableid=dt.id";
				break;
			}
		case 'photo': {
				$from .= ", media_files mf, media_relation mr";
				$where .= " and mf.filetype in (1) and mr.mediafilesid=mf.id and mr.datatableid=dt.id";
				break;
			}
		case 'image': {
				$from .= ", media_files mf, media_relation mr";
				$where .= " and mf.filetype in (1,6,7) and mr.mediafilesid=mf.id and mr.datatableid=dt.id";
				break;
			}
	}

	if (!empty($y['spec'])) {
		$specIds = GetArticleSpecial($y['spec'], ['all' => 'list']);
		$where .= " and dt.id in ($specIds)";
	}

	$q = "select dt.id
	from datatable dt $from
	where dt.categoryid in ($xCatId) and dt.active=1 {$y['Where']} $where
	group by dt.id
	{$y['Order']}
	{$y['Limit']}";
	if ($y['showQuery'] == true) {
		var_dump($q);
	}
	$res = db_array($q);
	foreach ($res as $Id => $row) {
		$Data += GetArticleData($Id, ['Single' => $y['single']]);
	}


	return $Data;
}

/* return all tags in this article */
function GetArticleTags($xId, $x = [])
{
	$y['Where'] = "";
	$y['Order'] = "";
	$y['Limit'] = "";
	$y['Type'] = "array";
	$y = array_replace($y, $x);

	$q = "select t.id 'id', t.name 'name'
	from general_vars t, datatable_tags dtt
	where dtt.dataid in ($xId) and t.id=dtt.tagid {$y['Where']}
	{$y['Order']}
	{$y['Limit']}";
	$Data = db_array($q);

	$Dat = [];
	foreach ($Data as $Id => $Arr) {
		$Dat[] = $Arr['id'];
	}

	switch ($y['Type']) {
		case 'array': {
				break;
			}
		case 'string': {
				$Data = implode(',', $Dat);
				break;
			}
	}

	return $Data;
}

/* return all articles has xSpecial ( id | name ) */
function GetArticleSpecial($xSpecial = 0, $x = [])
{
	$y = [
		'all' => 'single',
		'showQuery' => false,
	];
	if (gettype($x) == "array") {

		$y = array_replace($y, $x);
	}

	if ($xSpecial === 0 || $xSpecial > 0) {
		$SpecId = $xSpecial;
	} else {
		$q = "select id 
		from general_vars
		where var='$xSpecial'";
		$res = SendQuery($q);
		if ($row = Fetch($res)) {
			$SpecId = $row['id'];
		} else {
			$SpecId = 0;
		}
	}

	$q = "select dataid
	from datatable_special
	where specid='$SpecId'";
	if ($y['showQuery']) {
		var_dump($q);
	}
	$res = SendQuery($q);
	if ($y['all'] == 'arr' or $y['all'] == 'list') {
		while ($row = Fetch($res)) {
			$Data[] = $row['dataid'];
		}
		if ($y['all'] == 'list') {
			$Data = implode(',', $Data);
		}
	} elseif ($row = Fetch($res)) {
		$Data = $row['dataid'];
	} else {
		$Data = 0;
	}

	return $Data;
}

/* return 1 row from general var has ( id | name ) */
function GetGvarData($xSpecial, $x = [])
{

	$y['ShowQuery'] = false;
	$y['Single'] = true;
	$y['Col'] = '';
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	if ($xSpecial > 0) {
		$Extra = "id='$xSpecial'";
	} else {
		$Extra = "var='$xSpecial'";
	}
	$Data = db_array("select *
		from general_vars
		where $Extra");

	if ($y['Single']) {
		$Data = $Data[key($Data)];
	}
	if (!empty($y['Col'])) {
		$Data = @$Data[$y['Col']];
	}

	return $Data;
}

/* return all gen vars has parent ( id | name ) */
function FindGvar($xSpecial = 0, $xOrder = "order by pos, id")
{
	$Data = [];
	if ($xSpecial > 0) {
		$Extra = "and parent='$xSpecial'";
	} else {
		$Extra = "and parent=(select id from general_vars where var='$xSpecial')";
	}
	$res = db_array("select *
		from general_vars
		where 1=1 $Extra
		$xOrder");
	foreach ($res as $Id => $row) {
		$Data += GetGvarData($Id);
	}
	return $Data;
}

/* send email */
function SendMsg($xMsg, $x = [])
{

	$y['To'] = 'info@gggroup.pro';
	$y['From'] = 'info@domain.com';
	$y['name'] = 'ali';
	$y['Subject'] = 'Contact';
	$y['phone'] = '123123';
	$y['jobtitle'] = 'abc';
	$y['company'] = 'barmaja';

	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$msg =
		'<html>

	<head>
	<meta http-equiv="Content-Language" content="en-us">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>' . $y['Subject'] . '</title>
	</head>

	<body>

	<div align="center">
	<table border="1" cellpadding="10" style="border-collapse: collapse">';
	// foreach ($xMsg as $K => $V) {
	// <td style="color: #FFFFFF; background-color: #003366" valign="top" align="left"><font face="Tahoma">'.$K.':</font></td>
	$msg .= '
		<tr>
		<td valign="top" align="left">Name</td>
		<td valign="top" align="left">' . $y["name"] . '</td>
		</tr>
		<tr>
		<td valign="top" align="left">Phone</td>
		<td valign="top" align="left">00' . $y["phone"] . '</td>
		</tr>
		<tr>
		<td valign="top" align="left">company</td>
		<td valign="top" align="left"> ' . $y["company"] . '</td>
		</tr>
		<tr>
		<td valign="top" align="left">job title</td>
		<td valign="top" align="left">' . $y["jobtitle"] . ' </td>
		</tr>
		
		</tr>';
	// }
	//  <td valign="top" align="left">'.$xMsg.'</td>
	$msg .= '</table>
	
	</div>
' . $xMsg . '
	</body>

	</html>
	';
	$headers  = 'MIME-Version: 1.0' . "\r\n";
	$headers .= 'Content-type: text/html; charset=utf-8' . "\r\n";
	$headers .= "From: " . $y['From'] . "\r\n";

	// mail($y['To'], $y['Subject'], $msg, $headers);

	if (mail($y['To'], $y['Subject'], $msg, $headers)) {
		echo '<script>alert("message sent")</script>';
	} else {
		echo '<script>alert("message failed")</script>';
	}
}
function SendMsg2($xMsg, $x = [])
{

	$y['To'] = 'info@gggroup.pro';
	$y['From'] = 'info@domain.com';
	$y['phone'] = 'ali';
	$y['code'] = 'ali';
	$y['fname'] = 'Contact';
	$y['Subject'] = 'Dowbload your portfolio';
	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$msg =
		'<html>
	<head>
	<meta http-equiv="Content-Language" content="en-us">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>' . $y['Subject'] . '</title>
	</head>

	<body>

	<div align="center">
	<table border="1" cellpadding="10" style="border-collapse: collapse">';
	$msg .= '
		<tr>
		<td valign="top" align="left">Name</td>
		<td valign="top" align="left">' . $y["fname"] . '</td>
		</tr>
		<tr>
		<td valign="top" align="left">Mobile</td>
		<td valign="top" align="left">' . $y["code"] . ' ' . $y["phone"] . '</td>
		</tr>
		<tr>
		<td valign="top" align="left">Email</td>
		<td valign="top" align="left">' . $y["From"] . '</td>
		</tr>
		</tr>';

	$msg .= '</table>
	</div>

	</body>

	</html>
	';
	$headers  = 'MIME-Version: 1.0' . "\r\n";
	$headers .= 'Content-type: text/html; charset=utf-8' . "\r\n";
	$headers .= "From: " . $y['From'] . "\r\n";

	if (@mail($y['To'], $y['Subject'], $msg, $headers)) {
		echo '<script>alert("message sent")</script>';
	} else {
		echo '<script>alert("message failed")</script>';
	}
}
function SendMsg3($xMsg, $x = [])
{

	$y['To'] = 'info@gggroup.pro';
	$y['From'] = 'info@domain.com';
	$y['lname'] = 'ali';
	$y['fname'] = 'Contact';
	$y['Subject'] = 'GGGroup Company Profile';


	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}
	$msg =
		'<html>

	<head>
	<meta http-equiv="Content-Language" content="en-us">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>' . $y['Subject'] . '</title>
	</head>

	<body>

	<div align="center">
	<div>Dear ' . $y['fname'] . ',</div><br>
	<div>Thank you for your interest in our company\'s services. Please find our company profile as pdf. file by clicking on the link below:</div>
	<div>www.gggroup.pro/files/GGGROUP_Company_Profile.pdf</div><br>
	<div>Thank you</div>
	<div style="font-size:14px; font-family:Arial">

	<p>
	<br>Best Regards.
	</p>
	
	<p>
	<span style="font-weight:bold; font-size:18px; ">GGgroup Digital Team</span>
	</p>
	
	<p>
		<br>
	<img src="https://gggroup.pro/img/logo.png" width="180">
		
	</p>
	<i>Power On Your Full Pontential!</i><br>
	<p>
	<b>Address:</b> Lebanon, Beirut, MarMkhaeil <br>Church Intersection, Sbeity Bldg., 7th Flr. 
	<br><b>Mobile:</b> <a href="tel:009613643382">+961 3 64 33 82</a>
	
	<br><b>Website:</b> <span style="color:#7f7f7f"><a href="www.gggroup.pro" target="_blank">www.gggroup.pro</a></span>
	</p>
	
	</div>

	</body>

	</html>
	';
	$headers  = 'MIME-Version: 1.0' . "\r\n";
	$headers .= 'Content-type: text/html; charset=utf-8' . "\r\n";
	$headers .= "From: " . $y['From'] . "\r\n";

	if (@mail($y['To'], $y['Subject'], $msg, $headers)) {
		// echo '<script>alert("message sent")</script>';
	} else {
		echo '<script>alert("message failed")</script>';
	}
}

/* gets media data based on id */
function GetMediaData($xId = 0)
{
	global $DefImg;

	$Data = db_array("select *
		from media_files
		where active=1 and id='$xId'");
	foreach ($Data as $Id => $Arr) {
		$Data[$Id]['ext'] = substr($Arr['original'], strrpos($Arr['original'], '.') + 1);

		if ($Arr['filetype'] == 1) {
			$Data[$Id]['image'] = 'sitesdata/media_orig/' . rawurlencode($Arr['original']);
		} else if ($Arr['filetype'] == 7 or $Arr['filetype'] == 6) {
			$Data[$Id]['image'] = $Arr['original'];

			if ($Arr['filetype'] == 6) {
				$Data[$Id]['src'] = 'https://www.youtube.com/embed/';
			} else if ($Arr['filetype'] == 7) {
				$Data[$Id]['src'] = 'https://player.vimeo.com/video/';
			}
			$Data[$Id]['src'] = $Data[$Id]['src'] . $Arr['embed'];
		}

		if (empty($Data[$Id]['image'])) {
			$Data[$Id]['image'] = $DefImg;
		}
	}
	return $Data;
}

/* return all media for article(1) or category(2) based on id */
function FindMedia($xId, $xTable = 1, $order = "")
{
	$Data = [];

	if ($xTable == 1) {
		$Table1 = "media_relation";
		$Table2 = "datatableid";
	} else {
		$Table1 = "media_relation_cat";
		$Table2 = "categoryid";
	}

	$q = "select mf.id 'id', mr.default 'default',mr.name 'new'
	from media_files mf, `$Table1` mr 
	where mf.active=1 and mr.`$Table2`='$xId' and mr.mediafilesid=mf.id $order";
	$res = db_array($q);
	foreach ($res as $Id => $row) {
		$Data += GetMediaData($Id);
		$Data[$Id]['default'] = $row['default'];
		$Data[$Id]['new'] = $row['new'];
	}
	return $Data;
}

/* get category or article default img */
function GetImg($xData)
{
	global $DefImg;

	$Data = [];

	foreach ($xData as $Id => $Arr) {
		switch ($Arr['filetype']) {
			case '1': {
					if (!empty($Arr['original'])) {
						$Img = 'sitesdata/media_orig/' . rawurlencode($Arr['original']);
					}
					break;
				}
			case '5': {
					if (!empty($Arr['original'])) {
						$Img = $DefImg;
						$Data['video'] = 'sitesdata/media_orig/' . rawurlencode($Arr['original']);
					}
					break;
				}
			case '6':
			case '7': {
					if (!empty($Arr['image'])) {
						$Img = $Arr['image'];
						$Data['src'] = $Arr['src'];
					}
					break;
				}
		}

		if (!empty($Img)) {
			$Data['Img'] = $Img;
			$Data['filetype'] = $Arr['filetype'];
		}

		if ($Arr['default'] == 1) {
			break;
		}
	}
	if (empty($Img)) {
		$Data['Img'] = $DefImg;
		$Data['filetype'] = 0;
	}
	return $Data;
}

/* return name for page's title by ( CatId | ItemId ) */
function PageName()
{
	$Id = GetPost('CatId');
	if (!empty($Id)) {
		$Name = GetcatData($Id, ['Col' => 'name']);
	} else {
		$Id = GetPost('ItemId');
		if (!empty($Id)) {
			$Data = GetArticleData($Id, ['Single' => false]);
			if (count($Data) > 0) {
				$Name = $Data[$Id]['Name'];
			}
		}
	}

	if (empty($Name)) {
		$Name = 'Home';
	}

	return $Name;
}

function UrlParser($xUrl)
{
	parse_str(parse_url($xUrl, PHP_URL_QUERY), $Data);
	return $Data;
}

function CheckArrKeys($xKey, $xArr)
{
	if (array_key_exists($xKey, $xArr)) {
		$Ret = $xArr[$xKey];
		return $Ret;
	}
	foreach ($xArr as $K => $V) {
		if (is_array($V)) {
			if ($K == "Sub") {
				$Ret = CheckArrKeys($xKey, $xArr[$K]);
				if ($Ret) {
					return $Ret;
				}
			}
		}
	}
	return false;
}

function PrintMenu($xData)
{
	$Html = '';
	foreach ($xData as $Id => $Arr) {
		if (count($Arr['Sub']) > 0) {
			$Parent = 'parent';
		} else {
			$Parent = '';
		}

		if (!empty($Arr['link']) & $Arr['link'] != "#") {
			$Link = $Arr['link'] . '&CatId=' . $Id;
		}
		// else if($Arr['Design']!='') {
		// 	$Link = $Arr['Design'].'&CatId='.$Id;
		// }
		else {
			$Link = '#';
		}
		$Cid = GetPost('CatId');
		if (empty($Cid)) {
			$ItemId = GetPost('id');
			$Article = GetArticleData($ItemId);

			if (count($Article) > 0) {
				$Cid = $Article['categoryid'];
			} else {

				$Cid = GetCatSpecial('Home');
			}
		}
		$Active = ($Cid == $Id or CheckArrKeys($Cid, $Arr['Sub'])) ? 'active' : '';
		$icon = '';
		if (sizeof($Arr['Sub']) > 0) {
			$icon = '<i class="icon fas fa-chevron-down"></i>';
		}
		if (count($Arr['Sub']) > 0) {
			$Html .= '<div class="menu-item ' . $Parent . ' ' . $Active . '">
			<a href="' . $Link . '" class="item-link">' . $Arr['name'] . $icon . '</a>';
			$Html .= '<div class="dropdown">';
			$Html .= PrintMenuSub($Arr['Sub']);
			$Html .= '</div>';
		} else {
			$Html .= '<div class="menu-item ' . $Parent . ' ' . $Active . '">
			<a href="' . $Link . '" class="item-link">' . $Arr['name'] . '</a>';
		}
		$Html .= '</div>';
	}
	return $Html;
}

function PrintMenuSub($xData)
{
	$Html = '';
	foreach ($xData as $Id => $Arr) {
		if (!empty($Arr['shadowbox'])) {
			$rel = 'rel="lightbox;height=350;width=480"';
		} else {
			$rel = '';
		}
		if (!empty($Arr['link'])) {
			$Link = $Arr['link'] . '&CatId=' . $Id;
		} else if ($Arr['Design'] != '') {
			$Link = $Arr['Design'] . '&CatId=' . $Id;
		} else {
			$Link = '#';
		}
		$Cid = GetPost('CatId');
		$Active = ($Cid == $Id or CheckArrKeys($Cid, $Arr['Sub'])) ? 'active' : '';

		$Html .= '
		<div class="dropdown-item ' . $Active . '">
		<a href="' . $Link . '" ' . $rel . ' class="cat-name">' . $Arr['name'] . '</a>';
		$Html .= '</div>
		';
	}
	return $Html;
}

function getparttext($text, $len)
{
	if (($xpos = @strpos($text, ' ', $len)) !== false) {
		$tempstr = substr($text, 0, $xpos);
	} else
		$tempstr = $text;
	return $tempstr;
}

function GetAds($x = [])
{
	global $page;

	$y['Pos'] = '';

	foreach ($x as $k => $v) {
		$y[$k] = $v;
	}

	$Html = '';

	$AdId = GetCatSpecial('Ad');

	switch ($page) {
		case '':
		case 'home': {
				$ExtraAd = "and ads_in in ('166','187')";
				break;
			}
		case 'category': {
				$ExtraAd = "and ads_in in ('184','187')";
				break;
			}
		case 'article': {
				$ExtraAd = "and ads_in in ('167','187')";
				break;
			}
		default: {
				$ExtraAd = "and ads_in='187'";
				break;
			}
	}

	if ($y['Pos'] == 154) {
		$Order =  [];
	} else {
		$Order =  ['Order' => "order by rand()", 'Limit' => "limit 0,1"];
	}

	$AdData = FindArticle($AdId, ['Where' => "and ad_pos='{$y['Pos']}' $ExtraAd"] + $Order);

	foreach ($AdData as $Id => $Arr) {
		$Html .= '<div class="ad-holder img-holder">';
		switch ($Arr['filetype']) {
			case '1': {
					$Html .= '<a class="ad img" href="' . $Arr['link'] . '" target="_blank" style="background-image: url(\'' . $Arr['Img'] . '\')"></a>';
					break;
				}
			case '6': {
					$Html .= '<iframe class="ad" height="100%" width="100%" src="https://www.youtube.com/embed/' . $Arr['Media'][key($Arr['Media'])]['YoutubeId'] . '?rel=0&amp;controls=0&amp;showinfo=0" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>';
					break;
				}
		}
		$Html .= '</div>';
	}

	return $Html;
}
