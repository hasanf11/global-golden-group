<?php
include_once('connect.php');
$folderId=@$_REQUEST['folderId'];

if($folderId!='')
	$folderUrl='&folderId='.$folderId;
else
	$folderUrl='';

$foldername='media_manager/';

if(isset($_GET['trash']))
	$trash=1;
else
	$trash=0;

$col="mrc.datatableid";
$arr_insertcfile=array();

if(floor(@$_REQUEST['dataid'])>0)
{
	$dataid=$_REQUEST['dataid'];
	$srcTable='media_relation';
	$col="mrc.datatableid";
}
elseif(floor(@$_REQUEST['categoryid'])>0)
{
	$dataid=$_REQUEST['categoryid'];
	$srcTable='media_relation_cat';
	$col="mrc.categoryid";
}
elseif(isset($_REQUEST['enumid']))
{
	$dataid=$_REQUEST['enumid'];
	$srcTable='media_relation_enum';
}
else
{
	$srcTable='media_relation';
	$dataid='';
}

$str_inserted='';
$str_insertcfile='';

if (empty($dataid)) {
	$dataid=0;
}

if($dataid!='')
{
	$result=SendQuery ("select mrc.id 'relationid', mrc.mediafilesid 'mediafilesid' , mf.name 'name' , mf.id 'fileid', mf.filetype 'filetype',mf.embed 'embed', mf.original 'original' from media_files mf, $srcTable mrc where $col='$dataid' and mrc.mediafilesid=mf.id");

	while($row=mysqli_fetch_array($result))
	{
		$relationid=$row['relationid'];
		$name=$row['name'];
		$fileid=$row['fileid'];
		$mediafilesid=$row['mediafilesid'];
		$filetype=$row['filetype'];
		$original=$row['original'];
		$embed=$row['embed'];

		$arr_insertcfile[]=$mediafilesid;
	}
}

if(count(@$arr_insertcfile)>0)
	$str_insertcfile=implode(',',$arr_insertcfile);

if($str_insertcfile=='')
{
	if(isset($_REQUEST['includefiles']))
	{
		$str_insertcfile=$_REQUEST['includefiles'];
		$arr_insertcfile=explode(',',$str_insertcfile);
	}
}

if(isset($_REQUEST['getdata']))
	$getdata=$_REQUEST['getdata'];
else
	$getdata=0;
?>

<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Media Manager
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<input type="hidden" id="includefiles" name="includefiles" value="<?php echo @$str_insertcfile; ?>">
								<style>
								.topTable button, .topTable select
								{
									margin-right:5px;
									margin-bottom:5px;
									
								}
							</style>

							<form id="filterForm" method="post">
								<div class="topTable" style="display:flex; flex-wrap:wrap">

									<a href="?page=media_manager&subpage=upload<?php echo $folderUrl; ?><?php echo $extraURL; ?>"><button type="button" class="btn btn-info" ><i class="fa fa-plus"></i>  Add New</button></a>

									<button type="button" class="btn btn-danger deleteSelected" trash="<?php echo $trash; ?>" style="display:inline"><i class="fa fa-trash"></i> Delete Selected</button>
									<?php
									if($trash==1)
										echo '<button type="button" class="btn btn-primary restoreSelected" style="display:inline"><i class="fa fa-recycle"></i> Restore Selected</button>';
									?>

									<?php
									if(@$getdata>0 and $trash==0)
									{
										if($getdata==1)
											echo '<button type="button" class="btn btn-primary save" style="display:inline" onclick="insertFILES()"><i class="fa fa-save"></i> Save Selected</button>';
										else
											echo '<button type="button" class="btn btn-primary save" style="display:inline" onclick="saveFILES('.$getdata.','.@$dataid.')"><i class="fa fa-save"></i> Save Selected</button>';
									}
									?>

									<select name="folderId" id="folderId" class="form-control" style="width:400px !important; flex-grow: 1;" onchange="submit()">
										<option value="">Select Folder</option>';
										<?php 
										echo getSelectBoxTree1('media_folders',$id=0, $lanid=0, $withoutFirst=0, $selectedId=$folderId, $getArr=0, $orderBy=" id"); 
										?>
									</select>
								</div>
							</form>

						</div>
						<table class="display table table-bordered table-striped" id="dynamic-table">
							<thead>
								<tr>
									<th><input type="checkbox" id="selectall" title="Select All"></th>
									<th>ID</th>
									<th>Preview</th>
									<th>Name</th>
									<th>Extension</th>
									<th>Folder</th>
									<th>Type</th>
									<th>Pos</th>
									<th class="sorting_disabled" style="width:170px;">Operations</th>
								</tr>
							</thead>
							<tbody>
								<?php
								$arr_type=array();
								$result=SendQuery ("select * from includetype");
								while($row=mysqli_fetch_array($result))
									$arr_type[$row['id']]=$row['name'];

								if($trash==1)
									$extQ=' and m.active=0';
								else
									$extQ=' and m.active=1';

								if($folderId!='')
									$extQ.=	' and mfo.id='.$folderId;

								$result=SendQuery ("select m.id 'id', m.name 'name', m.filetype 'filetype', m.original 'original', m.downloadnb  'downloadnb', m.viewnb 'viewnb', m.date 'date', m.embed 'embed',mfo.name 'filename', m.pos 'pos' from media_files m, media_folders mfo where m.folderid=mfo.id ".$extQ." order by pos desc, id desc");
								
								$w=1;
								while($row=mysqli_fetch_array($result) and false)
								{
									$id=$row['id'];
									$name=$row['name'];
									$folderName=$row['filename'];
									$filetype=$row['filetype'];
									$original=$row['original'];
									$pos=$row['pos'];
									$downloadnb=$row['downloadnb'];
									$viewnb=$row['viewnb'];
									$date=$row['date'];

									$ext='';
									$extPos=strrpos($original,'.');
									if($extPos!==false) $ext=substr($original,$extPos+1);

									$copylink='';
									$embed=$row['embed'];
									if($embed!='')
									{
										$copylink=$embed;

										$array = explode('=',$embed);
										$array1=explode('&',@$array[1]);
										$link=@$array1[0];
										$embed=$link;
									}

									$thumb_preview='
									<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
									</a>';

									if($filetype==1 and $original!='')
									{
										$w=''; $h='50';
										$newImg=resizeimg($sitesdata.'media_orig/'.$original,$sitesdata.'media_resize/',$w,$h);

										$thumb_preview='<a class="thumbBox" href="'.$sitesdata.'media_orig/'.$original.'" rel="lightbox[mediafile'.$id.']">
										<img border="1" src="'.$newImg.'" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$website.'sitesdata/media_orig/'.$original;	
									}
									elseif($filetype==2 and $original!='')
									{
										$icon='attachfile.png';

										if($ext=='doc' or $ext=='docx')
											$icon='word.png';
										elseif($ext=='pdf')
											$icon='pdf.png';
										elseif($ext=='txt')
											$icon='text.png';
										elseif($ext=='html')
											$icon='html.png';
										elseif($ext=='xls' or $ext=='xlsx')
											$icon='excel.png';

										$thumb_preview='<a class="thumbBox" class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
										<img border="1" src="media_manager/images/'.$icon.'" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$website.'sitesdata/media_file/'.$original;
									}
									elseif($filetype==4 and $original!='')
									{
										$thumb_preview='<a class="thumbBox" href="#" onclick="popUpWindow(\''.$sitesdata.'media_file/'.$original.'\', \'\',420,315)" rel="lightbox[mediafile'.$id.']">
										<img border="1" src="media_manager/images/soundfile.png" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$website.'sitesdata/media_file/'.$original;
									}
									elseif($filetype==5 and $original!='')
									{
										$thumb_preview='<a class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
										<img border="1" src="media_manager/images/videofile.png" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$website.'sitesdata/media_file/'.$original;
									}
									elseif($filetype==6 and $embed!='')
									{

										$thumb_preview='<a class="thumbBox" class="thumbBox" href="#"  onclick="popUpWindow(\'media_manager/video.php?link='.$embed.'\',\'\',\'\')">
										<img border="1" src="http://img.youtube.com/vi/'.$embed.'/default.jpg" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$embed;
									}
									elseif($filetype==7)
									{
										$thumb_preview='<a class="thumbBox" class="thumbBox" href="#"  onclick="popUpWindow(\'media_manager/video.php?link='.$embed.'\',\'\',\'\')">
										<img border="1" src="'.$row['original'].'" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$embed;
									}

									elseif($original!='')
									{
										$thumb_preview='<a class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
										<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
										</a>';

										$copylink=$website.'sitesdata/media_file/'.$original;
									}


									$checked='';
									$checkNB=0;
									if(@$str_insertcfile!='')
									{
										if(array_search($id,$arr_insertcfile)!==false)
										{
											$checked=' checked';
											$checkNB=1;
										}
									}
									echo '<tr id="tr'.$id.'" tdId="'.$id.'" class="trtable">
									<td><span class="hide">'.$checkNB.'</span>
									<input type=checkbox class="check" id="cfile'.$id.'" name="cfile'.$id.'" value="'.$id.'" '.$checked.' onclick="clickcheched(\''.$id.'\', this.checked)">
									</td>

									<td>'.$id.'</td>
									<td>'.$thumb_preview.'</td>

									<td id="tdName'.$id.'">'.$name.'</td>';
									echo '<td>'.$ext.'</td>';

									echo '<td>'.$folderName.'</td>
									<td>'.$arr_type[$filetype].'</td>

									<td align=center><span class="hide">'.$pos.'</span><input type="number" id="pos" fileid="'.$id.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.$pos.'"></td>';

									echo '<td class="operations">';

									echo ' <button class="btn fa fa-link" type="button" data-clipboard-text="'.$copylink.'"></button>';
									echo ' <button type="button" class="btn btn-danger fa fa-times deleteFile" trash="'.$trash.'" itemId="'.$id.'"></button>';

									if($trash==0) echo ' <a href="?page=media_manager&subpage=edit'.$extraURL.'&id='.$id.'"><button type="button" class="btn btn-info"><i class="fa fa-pencil"></i></button></a>';
									if($trash==1) echo ' <button type="button" class="btn btn-primary fa fa-recycle restoreFile" itemId="'.$id.'" title="Restore"></button>';

									echo '</td>
									</tr>';
								}
								?>
							</tbody>
						</table>
					</div>
				</div>
			</section>
		</div>
	</div>
</section>
</section>	
<script>
	$( document ).ready(function() 
	{
		
		var kkk = $('#dynamic-table').DataTable(
		{
			"aoColumnDefs": [{"bSortable":false,"aTargets":[-1], "width": "200px"},{"bSearchable":false,"aTargets":[-1]}],
			"iDisplayLength": 10,
			responsive: true,
			"aaSorting": [[ 1, "desc" ]],
			"autoWidth":false,
			dom: 'Bfrtip',
			ajax: 'media_manager/ajax.php?arrselected='+arr_checked,
			bServerSide: true,
			bProcessing: true,
			language: { search: "", searchPlaceholder: "ابحث هنا" },
			columns: [{ data: 'check'},{ data: 'id'},{ data: 'Preview'},{ data: 'name'},{ data: 'Extension'},{ data: 'folder'},{data: 'Type'},{data: 'pos'},{data: 'operator'}],
			"drawCallback": function( settings ) {
				Shadowbox.init({ skipSetup: true }); Shadowbox.setup();
			},
			buttons: 
			[
			'csvHtml5',
			{
				extend: 'print',
				//text: 'Print current page',
				autoPrint: true,
				exportOptions: {
					columns: ':visible',
				},
				customize: function (win) {
					var header = $("<div><img src='<?php echo @$mWebLink; ?>img/header.jpg' width='100%'></div>").css('text-align','center');
					var footer = $("<div style='display:none'>footer</div>").css('text-align','center');
					
					$(win.document.body).find('table').addClass('display').css('font-size', '12px');
					$(win.document.body).find('table td').css('padding', '5px');
					$(win.document.body).find('table th').css('padding', '5px');
					$(win.document.body).find('tr:nth-child(odd) td').each(function(index){
						$(this).css('background-color','#eee');
					});
					$(win.document.body).find('h1').replaceWith(header);
					$(win.document.body).find('table').after(footer);
				}
			}
			]
		});
		
	});
	

	var arr_checked=new Array();
	
	if(document.getElementById('includefiles').value!='')
	{
		var vstr=document.getElementById('includefiles').value;
		arr_checked=vstr.split(',');
	}
	
	function clickcheched(cid, stat)
	{
		if(stat==true)
		{
			a=arr_checked.indexOf(cid);
			if(a<0)
				arr_checked.push(cid);
		}
		else
		{
			a=arr_checked.indexOf(cid)
			if(a>=0)
				arr_checked.splice(a, 1);
		}
		document.getElementById('includefiles').value=arr_checked.join(',');	
	}
	
	function insertFILES()
	{
		var con=confirm("Are you sure you want to insert the selected files?"); 
		if(con)
		{ 	
			vstr=document.getElementById('includefiles').value;
			$.ajax({url:'media_manager/insertfiles.php?p='+<?php echo @$dataid; ?>+'&allid='+vstr
				, error: function()
				{
					new Messi('Procedure failed, Please inform the admin about this failure', {modal:true,autoclose:autoCLOSEtime});
				}
				, beforeSend:function()
				{
					document.getElementById('absoluteDIV').style.display='block';
					document.getElementById('absoluteDIV').innerHTML='<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>';
				}
				, success:function(result)
				{
					parent.document.getElementById('insertfiles').value=vstr;
					parent.document.getElementById('divinsertfiles').innerHTML=result;
					parent.Shadowbox.init({ skipSetup: true }); parent.Shadowbox.setup();
					top.Shadowbox.close()
				}
				, complete:function()
				{
					document.getElementById('absoluteDIV').style.display='none';
					document.getElementById('absoluteDIV').innerHTML='';
				}
			});
		}
	}
	function saveFILES(getdata,dataid)
	{
		var con=confirm("Are you sure you want to save the modifications?"); 
		if(con)
		{ 	
			var arrdataid=new Array();
			vstr=document.getElementById('includefiles').value;
			arrdataid=vstr.split(',');
			$.ajax({url:'media_manager/savefiles.php?allid='+vstr+'&getdata='+getdata+'&dataid='+dataid
				, error: function()
				{
					new Messi('Procedure failed, Please inform the admin about this failure', {modal:true,autoclose:autoCLOSEtime});
				}
				, beforeSend:function()
				{
					document.getElementById('absoluteDIV').style.display='block';
					document.getElementById('absoluteDIV').innerHTML='<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>';
				}
				, success:function(result)
				{
					//alert(result);
					parent.document.getElementById('files-'+dataid).innerHTML=arrdataid.length;
					parent.Shadowbox.init({ skipSetup: true }); parent.Shadowbox.setup();
					top.Shadowbox.close()
				}
				, complete:function()
				{
					document.getElementById('absoluteDIV').style.display='none';
					document.getElementById('absoluteDIV').innerHTML='';
				}
			});
		}
	}
	
	$( document ).ready(function() 
	{
		var clipboard = new Clipboard('.btn');
		
		$(document).on("click",".deleteFile",function()
		{
			itemId=$(this).attr("itemId");
			trash=$(this).attr("trash");
			
			if(trash==0)
				deleteITEM('media_manager/files_trash.php',''+itemId+'');
			else
				deleteITEM('media_manager/files_delete.php',''+itemId+'');
		});	
		
		$(document).on("click",".deleteSelected",function()
		{
			itemId=$("#includefiles").val();
			trash=$(this).attr("trash");
			
			if(itemId!='')
			{
				if(trash==0)
					deleteITEM('media_manager/files_trash.php',''+itemId+'');
				else if(trash==1)
					deleteITEM('media_manager/files_delete.php',''+itemId+'');
			}
			else
				alert('No File Selected');
		});
		
		$(document).on("click",".restoreSelected",function()
		{
			itemId=$("#includefiles").val();
			
			if(itemId!='')
			{
				deleteITEM('media_manager/files_restore.php',''+itemId+'');
			}
			else
				alert('No File Selected');
		});	
		
		$(document).on("click",".restoreFile",function(){
			itemId=$(this).attr("itemId");
			deleteITEM('media_manager/files_restore.php',''+itemId+'');
		});	
		
		$(document).on("change","#pos",function(){
			fileid=$(this).attr("fileid");
			pos=$(this).val();
			loadAjaxPage('media_manager/setpos.php?id='+fileid+'&value='+pos,'');
		});	
		
		$(document).on("click","#selectall",function()
		{
			var ischeck=$(this).prop('checked');
			$(".check").each(function() 
			{
				var cid=$(this).val();
				clickcheched(cid, ischeck);
				$(".check").prop('checked', ischeck);
			});
			
		});	
	})
	
	$("#folderId").editableSelect();
	
</script>		
<!--START script Copy-->
<script type="text/javascript" src="js/clipboard.min.js"></script>