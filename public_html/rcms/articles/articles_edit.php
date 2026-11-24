<?php
	/*
		Shadowbox return array:
		{
			5:
			{
				id:'5',
				file:'http://img.youtube.com/vi/AqIXcFf-7RE/default.jpg',
				name:'youtube'
			}
		}
		
		send Post Array
		{
			field[file] = 
			{
				default: 1,
				{image_id}:
				[
					{Lang_Id}: Caption
				]
			}
		}
	*/
		//delete values from array with specific length and preserve the original keys of each value

		include_once('connect.php');	
		function array_psplice($array, $offset = 0, $length = 1) {
			$return = array_slice($array, $offset, $length, true);

			foreach ($return as $key => $value) {
				unset($array[$key]);
			}

			return $return;
		}
		$FileType_Image=".jpg,.jpeg,.png,.gif";
		$FileType_Video=".ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2";
		$FileType_Document=".pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key";
		$foldername='articles/';
		$TableName='datatable';

		$Id			= (int)@$_REQUEST['id'];
		$sId		= @$_REQUEST['sId'];
		$submit		= GetPost('submit');

		$postField1 = [];
		$postField1['indate'] = $currentDate;
		$postField1['active'] = "";
		$postField1['categoryid'] = "";

		if ( ! empty($submit) )
		{
			$arr_lang = db_array(" select * from `language` where active = 1 ");
			$arrField = ["id", "categoryid", "pos", "viewnb", "indate", "userid", "active", "trash"];
			$field_files = [];
			$postFile = GetPost('files');
			$postField = GetPost('fields');
			$postFile = is_array($postFile) ? $postFile : [];
			// set multi language
			$system_fields = db_array(" select * from `system_fields` ");
			foreach($system_fields as $row)
			{
				$col_name = strtolower($row['ColumnName']);
				if ( isset($postFile[$col_name]) and $row['Type'] == 11 )
				{
					$data = $postFile[$col_name];
					$data = str_replace('\\"', '"', $data);
					$data = str_replace("\\'", "'", $data);
					if ( $data == "" ) $data = "{}";

					$field_files[$row['Id']] = json_decode($data, true);
				}

				if ($row['MultiLang'] != 1 )
				{
					$arrField[] = $col_name;
				}
				else
				{
					foreach ($arr_lang as $k => $v)
					{
						$tag = ($v['tag'] != "") ? '__'.$v['tag'] : '';
						$arrField[] = strtolower($col_name.$tag);
					}
				}

			}

			// test if field in table
			foreach ($postField as $k => $v)
			{
				$key = array_search( strtolower($k) , $arrField);
				if ( $key !== false ) $postField1[$arrField[$key]] = $v;
			}

			// insert
			if($Id == 0)
			{
				$res = db_count (" insert `$TableName` (`userid`) values ('$mUserId') ");
				$Id = InsertId();
			}

			// update
			if ($Id > 0)
			{
				
				foreach ($_POST['upload'] as $key => $value) {
					$q="update media_relation set name='".$value."' where mediafilesid=".$key." and datatableid=".$Id;
					$res = mysqli_query($db, $q);
				}

				$fields_arr = [];
				foreach ($postField1 as $k => $v)
				{
					if ( is_array($v) ) $v = json_encode ($v, JSON_FORCE_OBJECT);

					$vv = "'{$v}'";
					if ($v == "" or $v == "null" or $v == "'null'") $vv = "null";

					if ($k=='writer')
					{
						if ($v > 0)
						{
							$v = intval($v);
						}
						if ($v!='null' and !empty($v) and $v!='undefined' and is_string($v))
						{
							db_count(" insert into datatable (name, categoryid, active) values ('$v', '24', '1') ");
							$v = InsertId();
							$vv = "'$v'";
						}
						else {
							$vv="0";
						}

					}
					$fields_arr[] = "`$k` = $vv";
				}

				$fields_str = implode (", ", $fields_arr);
				$res = db_count (" update `$TableName` set {$fields_str} where `id` =  '$Id' ");

				$Tags = GetPost('tags');
				$TagIds = ( ! empty($Tags['id']) ) ? explode(',', $Tags['id']) : [];
				db_count(" delete from datatable_tags where dataid='$Id' ");
				foreach ($TagIds as $v)
				{
					if (strpos($v,"\\")>-1)
					{
						$v = explode("\\'", $v);
						db_count(" insert into general_vars (name, parent) values ('{$v[1]}', '158') ");
						$TagId=InsertId();
					}
					else
					{
						$TagId = $v;
					}
					db_count(" insert into datatable_tags (dataid, tagid) values ('$Id','$TagId') ");
				}
				$folderId=floor(@$_GET['folderId']);


				$filesId = GetPost('uploadedFiles');
				if (empty($filesId)) {
					$filesId = [];
				}
				else {
					$filesId = explode(',', $filesId);
				}
				foreach ($filesId as $k=>$v) {
					db_count(" insert into `media_relation` (datatableid, field_id, mediafilesid, lang_id, name, pos, `default`) 
						values ('{$Id}', '{$_POST['field_id']}', '{$v}', '1', '".$_POST['upload'][$k]."', '0', '0')");
				}

				$count = sizeof($_FILES['upfile']['name']);
				$update = array_psplice($_POST['upload'],0, (sizeof($_POST['upload'])-1)-$count);

				foreach ($update as $key => $value) {
					db_count(" update `media_relation` set name = '{$value}' where datatableid='{$Id}' and mediafilesid='{$key}'");
				}

			}

			if ($submit == 'update') header('location:?page=articles&subpage=view&sId='.$sId);
				if ($submit == 'saveNew') header('location:?page=articles&subpage=new&sId='.$sId);
					if ($submit == 'saveClose') header('location:?page=articles&subpage=view&sId='.$sId);

						$postField1 = [];
						$postField1['indate'] = "";
						$postField1['active'] = "";
						$postField1['categoryid'] = "";

					}
					else
					{
						if ($Id > 0)
						{
							$postField1 = db_first(" select * from `{$TableName}` where `id` = '{$Id}' ");

							$system_fields = db_array(" select * from `system_fields` ", 'Id');
							$files = db_array(" select * from `media_relation` where `datatableid` = '{$Id}' ");
							foreach ($files as $v)
							{

								$img_id = $v['mediafilesid'];
								if ($v['field_id'] > 0) {
									$field = $system_fields[$v['field_id']]['ColumnName'];
									if ( ! is_array($postField1[$field]) ) $postField1[$field] = [];
									if ( ! isset($postField1[$field][$img_id]) ) $postField1[$field][$img_id] = [];
									$postField1[$field][$img_id][$v['lang_id']] = $v['name'];
									if ( $v['default'] == 1 ) $postField1[$field]['default'] = $img_id;
								}
							}

							foreach ($postField1 as $k => $v)
							{
								if ( is_array($v) ) $postField1[$k] = json_encode($v, JSON_FORCE_OBJECT);
							}

							$sId = $postField1['categoryid'];
							$name = @$postField1['name'];
						}
					}

					$PageVar = ($sId == 38) ? 'Ad' : 'Article';	
					$AdDisplay = ($sId == 38) ? 'display: none' : '';	

					?>
					<script src="js/fields-create.js"></script>
					<style>
					.noselect {
						user-select: none;
					}

					.field {
						outline: 0;
						border: 1px solid #e2e2e4;
						border-radius: 4px;
						color: #777;
						font-size: 14px;
						padding: 6px 12px;
					}

					section .head {
						padding: 10px 15px;
						border-bottom: 1px solid #eff2f7;
						font-size: 18px;
						color: #797979;
						display: flex;
						justify-content: space-between;
						align-items: center;
					}
				</style>

				<section id="main-content" class="newSectionPage">
					<section class="wrapper site-min-height">
						<div class="row">
							<div class="col-lg-12">
								<section class="panel">
									<header class="panel-heading">
										<?php echo ($Id == 0?"Create":"Edit"); ?> <?php echo $PageVar; ?>
										<a href="?page=articles&subpage=view&sId=<?php echo $sId; ?>"><button type="button" class="btn btn-info "><i class="fa fa-sitemap"></i> Back</button></a>
									</header>
									<div class="panel-body">
										<form class="form-horizontal tasi-form" method="post" enctype="multipart/form-data">
											<input type=hidden name=id value='<?php echo $Id; ?>'>
											<input type=hidden name=ipload[4] value='<?php echo $Id; ?>'>
											<div class="form-group"  style="<?php echo $AdDisplay; ?>">
												<label class="col-sm-2 control-label" for="scat">Section Name</label>
												<div class="col-sm-10" id="sparent">
													<select name="fields[categoryid]" id="scat" class="form-control" required>
														<option value="">Select Section</option>
														<?php
														echo getSelectBoxTree1('datacategory',$id=0, 0, $withoutFirst=0, $selectedId=@$sId); 
														?>
													</select>
												</div>
											</div>

											<div id="DinamicContent"></div>
											<div id="full-description-box"  style="<?php echo $AdDisplay; ?>">

											</div>
											<?php
											if ($subpage == "new") {
												echo '
												<div class="pull-right">
												<input type="checkbox" checked id="dataactive"  name="fields[active]" value=1 /> Publish
												<button class="btn btn-info" type="submit" name="submit" value="saveNew">Create & New</button>
												<button class="btn btn-success" type="submit" name="submit" value="saveClose">Create & Close</button>
												<a href="?page=articles&subpage=view&sId='.$sId.'" class="btn bnt-margin btn-danger ">Cancel</a>
												</div>';
											} else {
												echo '
												<div class="pull-right">
												<input type="checkbox" checked id="dataactive"  name="fields[active]" value=1 /> Publish
												<button class="btn btn-success" type="submit" name="submit" value="update">Update</button>
												<a href="?page=articles&subpage=view&sId='.$sId.'" class="btn bnt-margin btn-danger ">Cancel</a>
												</div>';
											}
											?>
										</form>
									</div>
								</section>
							</div>
						</div>
					</section>
				</section>
			</section>

			<script>
				<?php echo Create_fieldsFile(); ?>
				<?php echo Create_languagesFile(); ?>
				var arr_row = <?php echo json_encode($postField1); ?>;

				var article_name = {
					Label:"<?php echo ($sId == 38) ? 'Ad Name':'Article Headline'; ?>",
					Name:"name",
					ColumnName:"name",
					Type:"2",
					Parameter:"required",
					MultiLang:"0"
				}

				var full_description = {
					Label:"Description",
					Name:"description",
					ColumnName:"description",
					Type:"5",
					MultiLang:"0"
				}

				$("#article-name-box").html( Create_FieldByJSON(article_name) );
				$("#article-name-box").append( "<div class='form-group'></div>" );

				$('.default-date-picker').datepicker({
					format: 'yyyy-mm-dd',
					todayHighlight: true,
					autoclose: true,
				});


				$("#scat").editableSelect().on('select.editable-select', function (e, li) {
					CKEDITOR.instances={};
					var div = $("#DinamicContent");
					div.html("");

					/*Get Data JSON*/
					fields=li.attr('fields');

					if (fields == undefined) fields = "";
					if (fields == "'0'") fields = "";
					if(fields!="") {
						fieldsArr=fields.split(",");

						fieldsArr.forEach (function(k) {


							var data = Fields_DB_JSON[k];
							data = Create_FieldByJSON(data);
							div.append(data);

						});
					}

					$("#full-description-box").html( Create_FieldByJSON(full_description) );
					$("#full-description-box").append( "<div class='form-group'></div>" );

					div.append("<div class='form-group'></div>");
					$(".depended input").prop('disabled',true);
				});

				/*$("#scat").editableSelect();*/
				$("#scat").data("editableSelect").select();
				$("#scat").data("editableSelect").hide();
				$(document).ready(function () {
					$(document).on('click','.delet',function(){
						var result = confirm("Are you sure to delete?");
						if(result){
							var parent = $(this).parents(".img");
							var image_id = $(this).attr("image-id");
							parent.hide();
							$.ajax({
								url: '../rcms/media_manager/image_unlink.php',
								method: 'post',
								data: {imgId:image_id, id:'<?php echo $Id; ?>', type: 'article'},
							}).done(function(res){

							});
						}
					});
				});
			</script>		