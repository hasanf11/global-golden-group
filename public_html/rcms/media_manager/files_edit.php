<?php include_once('connect.php'); ?>
<script>
	function showExtraTD(name,extra)
	{
		$("."+extra+"TD").hide();
		$("."+extra+"TD input").removeAttr('required');
		
		$("."+name+"TD").show();
		$("."+name+"TD input").attr('required','required');
	}
</script>
<?php 
	$foldername='media_manager/';
	
	$postField1 = [];
	$postField1['name'] = "";
	$postField1['description'] = "";
	
	$id=floor($_GET['id']);
	
	if(isset($_POST['scatfolder']))
	{
		$scatfolder=$_POST['scatfolder'];
		$uploadtype=$_POST['uploadtype'];
		$original0=$_POST['original0'];
		$embed0=$_POST['embed0'];
		
		$upErr='';
		
		
		if($_FILES['upfile']['name'][0]!='')
		{
			if($uploadtype==1)
			$arr_uploadfiles=uploadFile('upfile', 'jpg,jpeg,gif,png',$sitesdata.'media_orig/');
			else
			$arr_uploadfiles=uploadFile('upfile', '*',$sitesdata.'media_file/');
			
			
			foreach($arr_uploadfiles as $upval)
			{
				if((strstr($upval, 'Error!')==false))
				{						
					$original0=$upval;
				}
				else
				$upErr.=$upval;
			}
		}
		
		$result1=SendQuery ("update media_files set folderid='$scatfolder',filetype='$uploadtype',original='$original0', embed='$embed0' where id='$id'");
		
		$postField1 = Mysql_Update_Multilang('media_files', $id, $postField1);
		
		if($upErr!='')
		echo("<script>alert('".str_replace('<br>','\n',$upErr)."');</script>");
		else
		echo '<script>window.location.href= "?page=media_manager&subpage=files'.$extraURL.'"</script>';
	}
	
	
	$result=SendQuery ("select * from media_files where id='$id'");
	while($row=mysqli_fetch_array($result))
	{
		$id=$row['id'];
		$folderid=$row['folderid'];
		$description=htmlspecialchars_decode($row['description']);
		$uploadtype=$row['filetype'];
		$embed=htmlspecialchars_decode($row['embed']);
		$original=$row['original'];
		$thumb_preview='';
		
		foreach ($row as $k => $v)
		{
			$postField1[$k] = $v;
		}
		
		$name = htmlspecialchars_decode(@$postField1['name']);
		
		if($original!='')
		{
			if($uploadtype==1)
			{
				$w=''; $h='50';
				$newImg=resizeimg($sitesdata.'media_orig/'.$original,$sitesdata.'media_resize/',$w,$h);
				
				$thumb_preview='<a class="thumbBox" href="'.$sitesdata.'media_orig/'.$original.'" rel="lightbox[mediafile'.$id.']">
				<img border="1" src="'.$newImg.'" style="height:50px" title="'.$name.'" >
				</a>';
				
			}
			elseif($uploadtype==2)
			{
				$icon='attachfile.png';
				
				$extPos=strrpos($original,'.');
				if($extPos!==false)
				{
					$ext=substr($original,$extPos+1);
					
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
				}
				
				$thumb_preview='<a class="thumbBox" class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
				<img border="1" src="media_manager/images/'.$icon.'" style="height:50px" title="'.$name.'" >
				</a>';
				
				$copylink=$website.'sitesdatamedia_file/'.$original;
			}
			elseif($uploadtype==4)
			{
				$thumb_preview='<a class="thumbBox" href="#"  onclick="popUpWindow(\''.$sitesdata.'/media_file/'.$original.'\', \'\',420,315)" rel="lightbox[mediafile'.$id.']">
				<img border="1" src="media_manager/images/soundfile.png" style="height:50px" title="'.$name.'" >
				</a>';
				
				$copylink=$website.'sitesdata/media_file/'.$original;
			}
			elseif($uploadtype==5)
			{
				$thumb_preview='<a class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
				<img border="1" src="media_manager/images/videofile.png" style="height:50px" title="'.$name.'" >
				</a>';
				
				$copylink=$website.'sitesdatamedia_file/'.$original;
			}
			elseif($uploadtype==6)
			{
				
				$thumb_preview='<a class="thumbBox" class="thumbBox" href="#"  onclick="popUpWindow(\'video.php\', \'link='.$embed.'\',420,315)">
				<img border="1" src="http://img.youtube.com/vi/'.$embed.'/default.jpg" style="height:50px" title="'.$name.'" >
				</a>';
			}
			else
			$thumb_preview='<a class="thumbBox" class="thumbBox" href="'.$sitesdata.'media_file/'.$original.'" rel="lightbox[mediafile'.$id.']">
			<img border="1" src="media_manager/images/infofile.png" style="height:50px" title="'.$name.'" >
			</a>';
		}
	}
?>
<script src="js/fields-create.js"></script>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Edit File
						<a href="?page=media_manager&subpage=files<?php echo $extraURL; ?>"><button type="button" class="btn btn-info "><i class="fa fa-picture-o"></i>  Back To File Manager</button></a>
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scatfolder">Folder Name</label>
								<div class="col-sm-10">
									<select name="scatfolder" id="scatfolder" class="form-control" required>
										<option value="">Select Folder</option>';
										<?php 
											echo getSelectBoxTree1('media_folders',$id=0, $lanid=0, $withoutFirst=0, $selectedId=$folderid, $getArr=0, $orderBy=" id"); 
										?>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="uploadtype">File Type</label>
								<div class="col-sm-10">
									<select id="uploadtype" name="uploadtype" onChange="showExtraTD(this.options[this.selectedIndex].text,'extra')" class="form-control">
										
										<?php
											
											$result=SendQuery ("select id, name from includetype order by id");
											
											while($row=mysqli_fetch_array($result))
											{
												$selected='';
												if(@$uploadtype==$row['id'])
												$selected='selected';
												echo '<option value="'.$row['id'].'" '.$selected.'>'.$row['name'].'</option>';	
											}
											
										?>
										
									</select>
								</div>
							</div>
							<div class="form-group youtubeTD extraTD" style="display:none">
								<label class="col-sm-2 control-label" for="embed0">Youtube Link</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" id="embed0" name="embed0" value="<?php echo @$embed; ?>" >
								</div>
							</div>
							<div id="title-box">
								<label class="col-sm-2 control-label" for="filetitle">Title</label>
							</div>
							<div id="desc-box">
								<label class="col-sm-2 control-label" for="filedesc">Description</label>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="upfile">Browse File</label>
								<div class="col-sm-10">
									<input type="hidden" id="original0" name="original0" value="<?php echo @$original; ?>">
									
									<?php
										if($thumb_preview!='')
										{
											echo '<div style="margin-bottom:5px; position:relative">
											<div style="position:absolute; padding:5px; top:0; left:0; color:#FFF; background:#FF0000; cursor:pointer" class="delThumb">X</div>
											'.$thumb_preview.'</div>';
										}
									?>
									
									<input type="file" class="form-control" name="upfile[]" id="upfile" accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key,.ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2" />
								</div>
							</div>
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Update</button>
						</form>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>
<script>
	<?php echo Create_fieldsFile(); ?>
	<?php echo Create_languagesFile(); ?>
	var arr_row = <?php echo json_encode($postField1); ?>;
	var file_name =
	{
		Label:"Name",
		Name:"name",
		ColumnName:"name",
		Type:"2",
		Parameter:"required",
		MultiLang:"1"
	}
	var description =
	{
		Label:"Description",
		Name:"description",
		ColumnName:"description",
		Type:"5",
		Parameter:"",
		MultiLang:"1"
	}
	
	
	$("#title-box").html( Create_FieldByJSON(file_name) );
	$("#title-box").append( "<div class='form-group'></div>" );
	
	$("#desc-box").html( Create_FieldByJSON(description) );
	$("#desc-box").append( "<div class='form-group'></div>" );
	
	$(document).on("click",".delThumb",function()
	{
		$(this).parent().hide('fast');
		$("#original0").val('');
	});
	
	$("#scatfolder").editableSelect();
	$("#uploadtype").editableSelect();
</script>
<?php
	if(@$embed!='')
	{
		echo '<script>showExtraTD("youtube","extra");</script>';	
	}
?>