<?php 
include_once('connect.php');
$foldername='media_manager/';
$folderId=floor(@$_GET['folderId']);

if(isset($_POST['scatfolder']))
{
	$scatfolder=$_POST['scatfolder'];
	$uploadtype=$_POST['uploadtype'];
	$filedesc=htmlspecialchars($_POST['filedesc'], ENT_QUOTES);

	$upErr='';
	if($uploadtype != 6 and $uploadtype != 7) {
		$imgName = GetPost('imgname');
		foreach ($imgName as $id => $v) {
			$q = "update media_files set name = '$v', folderid = '$scatfolder' where id = '$id'";
			SendQuery($q);
		}
	}
	elseif($uploadtype==6)
	{
		$embed0=htmlspecialchars($_POST['embed0'], ENT_QUOTES);
		parse_str( parse_url( $embed0, PHP_URL_QUERY ), $embed0);
		if(!empty($embed0['v'])) {
			$embed0 = $embed0['v'];
			$orig = 'https://img.youtube.com/vi/'.$embed0.'/hqdefault.jpg';
			$result1=SendQuery ("insert into media_files (folderid,filetype,name, description, embed, original) value ('$scatfolder','6', 'youtube', '$filedesc', '$embed0', '$orig')");
		}
	}
	elseif($uploadtype==7)
	{
		$vim0=htmlspecialchars($_POST['vim0'], ENT_QUOTES);
		SendQuery ("insert into media_files (folderid,filetype,name, description, embed) value ('$scatfolder','$uploadtype', '$vim0', '$filedesc', '$vim0')");
		$id = InsertId();

		$hash = file_get_contents('http://vimeo.com/api/oembed.json?url='.$vim0);
		$hash = json_decode($hash, true);

		$vimImg = $hash['thumbnail_url']; 
		$title = $hash['title'];
		$vidid = $hash['video_id'];

		SendQuery("update media_files set original='$vimImg', name='$title', embed='$vidid' where id=$id ");
	}

	if($upErr!=''){
		echo("<script>alert('".str_replace('<br>','\n',$upErr)."');</script>");
	}
	else{
		// echo '<script>window.location.href= "?page=media_manager&subpage=files'.$extraURL.'"</script>';
	}
}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Upload Files
						<a href="?page=media_manager&subpage=files<?php echo $extraURL; ?>"><button type="button" class="btn btn-info "><i class="fa fa-picture-o"></i>  Back To File Manager</button></a>
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scatfolder">Folder Name</label>
								<div class="col-sm-10">
									<select name="scatfolder" id="scatfolder" class="form-control" required>
										<?php 
										echo getSelectBoxTree1('media_folders',$id=0, $lanid=0, $withoutFirst=0, $selectedId=$folderId, $getArr=0, $orderBy=" id"); 
										?>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="uploadtype">File Type</label>
								<div class="col-sm-10">
									<select id="uploadtype" name="uploadtype" onChange="showExtraTD($(this).val(),'extra')" class="form-control" required>
										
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
									<input type="text" class="form-control" id="embed0" name="embed0" >
								</div>
							</div>
							<div class="form-group vimeoTD extraTD" style="display:none">
								<label class="col-sm-2 control-label" for="vim0">Vimeo Link</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" id="vim0" name="vim0" >
								</div>
							</div>
							<div class="form-group" style="display:none">
								<label class="col-sm-2 control-label" for="filetitle">Title</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="filetitle" id="filetitle" />
								</div>
							</div>
							<div class="form-group" style="display:none">
								<label class="col-sm-2 control-label" for="filedesc">Description</label>
								<div class="col-lg-10">
									<textarea contenteditable="true" name="filedesc" id="filedesc" class="form-control" rows="5" style="resize:none"></textarea>
								</div>
							</div>
							<div class="form-group extraTD pictureTD attachmentTD fileTD soundTD videoTD">
								<label class="col-sm-2 control-label" for="upfile">Browse File</label>
								<div class="col-sm-10">
									<input type="file" class="form-control" onchange="onUploadImage(this)" name="upfile[]" id="upfile" accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key,.ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2" multiple />
									<input type='hidden' class='upload-ids' name='uploadedFiles'>
									<div class="upload-handlers"></div>
								</div>
							</div>
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Upload Files</button>
						</form>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>		

<script>
	function showExtraTD(name,extra) {
		$("."+extra+"TD").hide();
		$("."+extra+"TD input").removeAttr('required');
		
		$("."+name+"TD").show();
		$("."+name+"TD input").attr('required','required');
		console.log(name);
	}
	
	$("#scatfolder").editableSelect({append:true})
	.on('append.editable-select', function (e, li, that)
	{
		var name = li.text();
		var nrid = li.attr("rid");
		
		$.ajax({url:'media_manager/createfolder.php?name='+name
			,cache:false
			,error: function()
			{
			}
			,success:function(result)
			{
				if(result!='')
				{
					that.add(name, 0, {0:{"name": "value", "value": result}} );
					
					var nnli = that.$list.find("li[value="+result+"]");
					that.select( $(nnli[0]) );
				}
			}
			,complete:function()
			{
			}
		});
	});
	
	$("#uploadtype").editableSelect()
	.on('select.editable-select', function(e, li, that){
		that.$input.change();
	});
	
	function onUploadImage(xThis)
	{
		var nthis = $(xThis)[0].files;
		var len = nthis.length;
		if(len==0) return;
		
		var handler = $(".upload-handlers");
		for (let file of Object.values(nthis))
		{

			var file_name = file.name;
			var last = file_name.lastIndexOf(".");
			file_name = file_name.substring(0, last);
			
			var item = $(`<div class='upload-handler'>
				<div class='btn'>Replay</div>
				<div class='upload-item'></div>
				<input style='width:100%' type='text' class='name' value="${file_name}" name="">
				</div>
				<div class='progress-handler'>
				<div class='progress-item'></div>
				</div>`);
			
			handler.append(item);
			
			var link = window.URL.createObjectURL(file);
			item.find(".upload-item").css("background-image", "url('"+link+"')")
			
			var size = file.size;
			if (size > (Math.pow(1024,5) * 3))
			{
				MyAlert('File Exceeds limit must be under 3MB');
			}
			
			var Type = file.type.split('/');
			var FileData =
			{
				Ext: Type[1],
				Type: Type[0],
				SaveName : (new Date).valueOf() +'.'+Type[1]
			}
			
			let formdata = new FormData();
			formdata.append('SaveName',FileData.SaveName);
			formdata.append('Type',FileData.Type);
			formdata.append('Ext',FileData.Ext);
			formdata.append("file[]", file);

			upload_image(formdata, item);
		}
		
	}
	
	function uploading(e)
	{
		if ( this.Holder == null ) return;
		if(e.lengthComputable)
		{
			var max = e.total;
			var current = e.loaded;
			var Perc = ((current * 100)/max).toFixed(0);
			
			var holder = $(this.Holder);
			var Button = holder.find('.btn');
			var Loader = holder.find('.progress-item');
			Loader.css("width", Perc+"%");
			
			if (Perc == 100)
			{
				Button.text("OK");
				Button.addClass("complete");
				holder.addClass('complete');
			}
		}
	}
	
	function upload_image(formdata, item, xthis=null)
	{
		if ( xthis != null )
		{
			$(xthis).hide();
			item.find(".btn").off('click');
		}
		item.removeClass("complete");
		item.find(".complete").removeClass("complete");
		
		var ajax = $.ajax(
		{
			url: "media_manager/uploading.php",
			data : formdata,
			cache:false,
			processData: false,  // tell jQuery not to process the data
			contentType: false,  // tell jQuery not to set contentType
			type: "post",
			dataType: "json",
			xhr: function()
			{
				var n_xhr = $.ajaxSettings.xhr();
				if(n_xhr.upload)
				{
					n_xhr.upload.Holder = item;
					n_xhr.upload.addEventListener("progress", uploading, false);
				}
				return n_xhr;
			}
		})
		.done(function(r)
		{
			item.find(".btn").addClass("complete");
			item.find(".btn").text("OK");
			item.find('input').attr('name',`imgname[${r.files}]`);
		})
		.error(function(r)
		{
			item.find(".btn").addClass("complete");
			item.find(".btn").text("Replay");
			
			item.find(".btn").on('click', function(){ upload_image(formdata, item, this); });

		})

		return ajax;
	}
	
</script>