<?php
include_once('connect.php');
$value = GetPost('val');
$field = GetPost('field');
$multi = (int)GetPost('multi');
$folder = (int)GetPost('folder');
if ( $folder == 0 ) $folder = 1;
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

	// selected
$Selected_Arr = [];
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
	t.id in ({$value}) 
	");
while ( $row = Fetch($res) )
{
	list ($name, $img) = media_data($row);
	$raw = [];
	$raw['id'] = $row['id'];
	$raw['image_id'] = $row['id'];
	$raw['name'] = $name;
	$raw['file'] = $img;
	$raw['rid'] = $row['rid'];
	$raw['field_id'] = $row['field_id'];
	$raw['default'] = $row['default'];

	$Selected_Arr[$row['id']] = $raw;
}
?>
<link href="../css/hdp.css" rel="stylesheet">
<script src="../js/jquery.js"></script>
<div class="head-holder">
	<select class="select-folder" onchange="folder=this.value; search('')">
		<option value=''>All Folders</option>
		<?php
		$res = SendQuery(" select * from `media_folders` order by name ");
		while ( $row = Fetch($res) )
		{
			$selected = ( $folder == $row['id']) ? " selected " : "";
			echo "<option value='{$row['id']}' {$selected}>{$row['name']}</option>";
		}
		?>
	</select>
	<input type=search class="text-search" placeholder="Search For An Image" onchange="search(this.value)">
</div>
<div class="file-holder" onscroll="LoadMode(this)">
	<div class="holder-scroll">
	</div>
</div>
<div class="select-btns">
	<div class="btn close" onclick="btn_close()">Cancel</div>
	<div class="btn save" onclick="btn_save()">Save</div>
</div>
<script>
	var draw = 0;
	var word = '';
	var multi = '<?php echo $multi; ?>';
	var field = 'file-<?php echo $field; ?>';
	var folder = '<?php echo $folder; ?>';
	var selected = <?php echo json_encode($Selected_Arr, JSON_FORCE_OBJECT); ?>;
	search('');
	
	function select_file(xthis)
	{
		var nthis = $(xthis);
		var nid = nthis.attr('nid');
		var name = nthis.find('.name').text();
		var file = nthis.find('.img').attr('data-src');
		
		if ( multi == 0 )
		{
			selected = {0:{id: nid, name: name, file: file}};
			$('.file').removeClass('active');
			nthis.addClass('active');
		}
		else
		{
			if ( nthis.hasClass('active') )
			{
				delete selected[nid];
				nthis.removeClass('active');
			}
			else
			{
				selected[nid] = {id: nid, name: name, file: file}; 
				nthis.addClass('active');
			}
		}
	}
	
	function btn_save()
	{
		$.each(selected, function(k,v)
		{
			var file0=selected[k].file;
			if ( file0.indexOf('../../') > -1 )
			{
				selected[k].file = file0.substr(3);
			}
		});
		parent.selected(field, selected);
		parent.Shadowbox.close()
	}
	
	function btn_close()
	{
		parent.Shadowbox.close()
	}
	
	function select_folder(id)
	{
		var finded = false;
		var param = window.location.search.split("&");
		for (k in param)
		{
			var kk = param[k];
			var data = kk.split("=");
			if ( data[0] == 'folder' )
			{
				finded = true;
				param[k] = 'folder='+id;
			}
		}
		
		param = param.join("&")
		if ( ! finded ) param += '&folder='+id;
		
		window.location = window.location.origin+window.location.pathname+param;
	}
	
	function search(xword)
	{
		word = xword;
		var arr_val = [];
		for( k of Object.values(selected) ) arr_val.push(k.id);

			var div = $(".holder-scroll");
		div.html('');
		$.ajax({url: 'select_ajax.php', data: {q: word, val: arr_val.join(","), folder: folder}, dataType: 'json'})
		.done(function(r)
		{
			draw = 0;
			var kk = Object.values(r);
			if (kk.length == 0) div.html("<div class='no-result'>no results!</div>");
			for (k of kk)
			{
				html = Draw(k);
				div.append(html);
			}
		});
	}
	
	var loading_more = false;
	function LoadMode(xthis)
	{
		if ( loading_more ) return;
		if ( xthis.scrollHeight - xthis.scrollTop > xthis.clientHeight + 100 ) return;
		var div = $(".holder-scroll");
		if ( div.find(".no-result").length > 0 ) return;
		
		loading_more = true;
		
		var arr_val = [];
		for( k of Object.values(selected) ) arr_val.push(k.id);

			$.ajax({url: 'select_ajax.php', data: {q: word, val: arr_val.join(","), folder: folder, draw: ++draw}, dataType: 'json'})
		.done(function(r)
		{
			var kk = Object.values(r);
			if (kk.length == 0) div.append("<div class='no-result'>no more results!</div>");
			for (k of kk)
			{
				html = Draw(k);
				div.append(html);
			}
		})
		.complete(function()
		{
			loading_more = false;
		});
	}
	
	function Draw(r)
	{
		var active = ( r.active == 1 ) ? "active" : "";
		return `
		<div class="file ${active}" onclick="select_file(this)" nid="${r.id}">
 		
		<div class="img" data-src="'${r.file}'" style="background:url('${r.file}') center no-repeat;background-size:contain;width: 100px;height: 100px;background-color: #fff;"></div>
		<div class="name">${r.name}</div>
		</div>`;
	}
	
</script>