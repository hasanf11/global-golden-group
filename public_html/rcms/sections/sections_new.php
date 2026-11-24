<?php
include_once('connect.php');
$foldername='sections/';
$categories='datacategory';
$id = GetPost('id');

$postField1 = [];
$postField1['name'] = "";
$postField1['seo-desc'] = "";
$postField1['full-desc'] = "";
$submit = GetPost('submit');

if(isset($_POST['fields']))
{
	$name=htmlspecialchars($_POST['fields']['name'], ENT_QUOTES);
	$TemplateId=intval($_POST['TemplateId']);
	$insertfiles=$_POST['insertfiles'];
	$position=intval($_POST['position']);
	$scat=@$_POST['scat'];
	$pageLink=htmlspecialchars(@$_POST['pageLink'], ENT_QUOTES);
	$sectionIcon=htmlspecialchars(@$_POST['sectionIcon'], ENT_QUOTES);
	$target=htmlspecialchars(@$_POST['target'], ENT_QUOTES);
	
	$Tags = GetPost('tags');
	if (!empty($Tags['id'])) {
		$TagIds = explode(',', $Tags['id']);
	}
	else {
		$TagIds=[];
	}

	$Active = GetPost('active');
	if (!empty($Active)) {
		$Active = 1;
	}
	else {
		$Active = 0;
	}

	$result0=SendQuery ("select name from $categories where name='$name' and parent='$scat' and id!='$id'");
	if(mysqli_affected_rows($db)>0)
	{
		echo("<script>alert('Insert Failed, This section already exist')</script>");
	}
	else
	{   			
		$indate=$localdate;

		if (empty($id)) {
			SendQuery ("insert into $categories (name) values ('$name')");
			$id=InsertId();
		}
		$q = "update $categories set
		name='$name', parent='$scat', pos='$position', TemplateId='$TemplateId', link='$pageLink', icon='$sectionIcon', target='$target', active='$Active'
		where
		id='$id'";
		SendQuery($q);

		$q="delete from datacategory_tags
		where catid='$id'";
		SendQuery($q);
		foreach ($TagIds as $v) {
			if (strpos($v,"\\")>-1) {
				$v = explode("\\'", $v);
				$q="insert into general_vars (name, parent)
				values ('{$v[1]}', '158')";
				SendQuery($q);
				$TagId=InsertId();
			}
			else {
				$TagId = $v;
			}
			$q="insert into datacategory_tags (catid, tagid)
			values ('$id','$TagId')";
			SendQuery($q);
		}

		$postField1 = Mysql_Update_Multilang($categories, $id, $postField1);


		$insertfiles='';
		if(count(@$arr_insertfiles)>0){
			$insertfiles=implode(',',@$arr_insertfiles);
		}

		if($insertfiles!='' ) {
			if($insertfiles!=$insertfiles) {
				$arr_insertfiles=explode(',',$insertfiles);

				SendQuery ("delete from media_relation_cat where categoryid='$id'");

				foreach($arr_insertfiles as $val) {
					if($val!=''){
						SendQuery ("insert into media_relation_cat (categoryid,mediafilesid) value ('$id','$val')");
					}
				}
			}
		}
		else {
			// SendQuery ("delete from media_relation_cat where categoryid='$id'");
		}

		
		if(!empty($submit)){

			if ($submit == 'update') header('location:?page=sections&subpage=view');
			if ($submit == 'saveNew') header('location:?page=sections&subpage=new');
			if ($submit == 'saveClose') header('location:?page=sections&subpage=view');
		}
	}
}

if(!empty($id)) {
	$arr_insertfiles=[];
	$result=SendQuery ("select mediafilesid from media_relation_cat where categoryid='$id'");
	while($row=mysqli_fetch_array($result))
	{
		$arr_insertfiles[]=$row['mediafilesid'];
	}

	$insertfiles='';
	if(count(@$arr_insertfiles)>0){
		$insertfiles=implode(',',@$arr_insertfiles);
	}

	$result0=SendQuery ("select * from $categories where id='$id'");
	$row0=mysqli_fetch_assoc($result0);
	$position=$row0['pos'];
	$scat=$row0['parent'];
	$TemplateId=$row0['TemplateId'];
	$pageLink=$row0['link'];
	$sectionIcon=$row0['icon'];
	$Target=$row0['Target'];
	$Active = $row0['active'];

	$Active = ($Active == 1) ? 'checked':'';

	foreach ($row0 as $k => $v)
	{
		$postField1[$k] = $v;
	}

	$name = @$postField1['name'];
}
?>
<script src="js/fields-create.js"></script>
<section id="main-content" class="newSectionPage">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create Section
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scat">Section Parent</label>
								<div class="col-sm-10" id="sparent">
									<select name="scat" id="scat" class="form-control">
										<option value="0" selected>Select Parent</option>
										<?php
										echo getSelectBoxTree1('datacategory', 0, $lanid=0, $withoutFirst=0, $selectedId=$scat, $getArr=0, $orderBy=" id", $exclude=$id); 
										?>
									</select>
								</div>
							</div>
							
							<div id="name-box">
								<label class="col-sm-2 control-label" for="categoryname">Section Name</label>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="position">Section Files</label>
								<div class="col-sm-10">
									<script>
										$(document).on('change','#uploadFile' , function()
										{ 
											var uploadlen=$(this)[0].files.length;
											var uploadname=$(this)[0].files.item(0).name;
											
											if(uploadlen==1)
												v=uploadname;
											else
												v=uploadlen+' files';
											
											$('#uploadFileBtn').removeClass('btn-primary').addClass('btn-warning');
											$('#uploadFileBtn span').text(' '+v);
										});
										
										function clearUpload()
										{
											$("#uploadFile").val("");
											
											$('#uploadFileBtn').removeClass('btn-warning').addClass('btn-primary');
											$('#uploadFileBtn span').text('  Upload Files');
										}
										
										$(document).on('click','#uploadFileBtn' , function()
										{ 
											if($(this).hasClass('btn-primary'))
												$('#uploadFile').click();
											else
												clearUpload();
										});
										
										$(document).on('click','#mediaManagerBtn' , function()
										{ 
											//clearUpload();
											popUpWindow('<?php echo $website; ?>?page=media_manager&subpage=files&getdata=1&shadow=1&includefiles='+insertfiles.value, '', '');
										});
									</script>
									<button id="mediaManagerBtn" type="button" class="btn btn-primary">
										<i class="fa fa-picture-o" aria-hidden="true"></i>
										<span> Media Manager</span>
									</button>

									<input type="hidden" name="insertfiles" id="insertfiles" value="<?php echo @$insertfiles; ?>">
									<div id="divinsertfiles" name="divinsertfiles" style="width:100%; margin-top:10px"></div>
									<script>insertMediaFiles('<?php echo $id; ?>', insertfiles.value, 'divinsertfiles')</script>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="position">Position</label>
								<div class="col-sm-10">
									<input type="number" min="0" class="form-control" name="position" id="position" value="<?php echo @$position; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="TemplateId">Section Template</label>
								<div class="col-sm-10">
									<select id="TemplateId" name="TemplateId" class="form-control">
										<option value=""></option>
										<?php
										$res=SendQuery ("select * from `system_template` ");
										while( $row=mysqli_fetch_assoc($res) )
										{
											$selected=(@$TemplateId==$row['Id']) ? 'selected':'';
											echo "<option value='{$row['Id']}' {$selected}>{$row['Name']}</option>";	
										}
										?>
									</select>
								</div>
							</div>

							<div class="form-group">
								<label class="col-sm-2 control-label" for="pageLink">Section Link</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="pageLink" id="pageLink" value="<?php echo @$pageLink; ?>">
								</div>
							</div>

							<div class="form-group">
								<label class="col-sm-2 control-label" for="target">Target</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="target" id="target" value="<?php echo @$Target; ?>">
								</div>
							</div>

							<div class="form-group">
								<label class="col-sm-2 control-label" for="sectionIcon">Section Icon</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="sectionIcon" id="sectionIcon" value="<?php echo @$sectionIcon; ?>">
								</div>
							</div>

							<div id="seo-desc-box">
								<label class="col-sm-2 control-label" for="pageDesc">SEO Description</label>
							</div>

							<div class="form-group" style="display: none;">
								<label class="col-sm-2 control-label" for="sectionIcon">Tags</label>
								<div class="col-sm-10">
									<div class="s-search-holder  form-control" s-multiple="true">
										<div class="s-tags">
											<?php
											$ArrId=[];
											$q="select tagid
											from datacategory_tags
											where catid='$id'";
											$res=SendQuery($q);
											while ($row=Fetch($res)) {
												$ArrId[]=$row['tagid'];
												$q1="select name 
												from general_vars
												where id='{$row['tagid']}'";
												$res1=SendQuery($q1);
												$row1=Fetch($res1);
												echo '<div class="s-tag" data-value="'.$row['tagid'].'">'.$row1['name'].' <div class="s-tag-remove">x</div></div>';
											}
											$TagIds = implode(',', $ArrId);
											?>
											<input type="text" class="s-search" name="tags[name]"/>
											<div class="clear"></div>
										</div>
										<input type="hidden" class="s-value" name="tags[id]" value="<?php echo $TagIds; ?>" >
										<div class="s-list">
											<?php 
											$q="select *
											from general_vars
											where parent=(select id from general_vars where var='Tags') and trash=0";
											$res=SendQuery($q);
											while($row=Fetch($res)) {
												echo '<div class="s-item" data-value="'.$row['id'].'">'.$row['name'].'</div>';
											}
											?>
										</div>
									</div>
								</div>
							</div>


							<div class="form-group">
								<label class="col-sm-2 control-label" for="active">Active</label>
								<div class="col-sm-10">
									<input type="checkbox" class="field checkbox " name="active" id="active" <?php echo @$Active; ?>>
								</div>
							</div>

							<div id="full-desc-box">
								<label class="col-lg-12 control-label" style="margin-bottom:10px" for="defaulthome">Section Description</label>
							</div>

							<div class="pull-right">
								<?php 
								if (!empty($id)) {
									echo '<button class="btn btn-success" type="submit" name="submit" value="update">Update</button>';
								}
								else {
									echo '<button class="btn btn-info" type="submit" name="submit" value="saveNew">Create & New</button>
									<button class="btn btn-success" type="submit" name="submit" value="saveClose">Create & Close</button>';
								}
								?>

							</div>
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
	var article_name =
	{
		Label:"Name",
		Name:"name",
		ColumnName:"name",
		Type:"2",
		Parameter:"required",
		MultiLang:"1"
	}

	var seo_desc =
	{
		Label:"Seo Description",
		Name:"seo-desc",
		ColumnName:"seo-desc",
		Type:"2",
		MultiLang:"1"
	}

	var full_desc =
	{
		Label:"Full Description",
		Name:"full-desc",
		ColumnName:"full-desc",
		Type:"2",
		MultiLang:"1",
		property:3
	}

	$("#name-box").html( Create_FieldByJSON(article_name) );
	$("#seo-desc-box").html( Create_FieldByJSON(seo_desc) );
	$("#full-desc-box").html( Create_FieldByJSON(full_desc) );

	$("#name-box").append( "<div class='form-group'></div>" );
	$("#seo-desc-box").append( "<div class='form-group'></div>" );
	$("#full-desc-box").append( "<div class='form-group'></div>" );

	$("#scat").editableSelect();
	$("#TemplateId").editableSelect();
</script>
