<?php
	include_once('connect.php');
	$id= $_GET['id'];
	
	$postField1 = [];
	$postField1['name'] = "";
	$postField1['description'] = "";
	
	$id=$_REQUEST['id'];
	
	
	if(isset($_POST['fields']))
	{
		$name = @$_POST['fields']['name'];
		
		$position=@$_POST['position'];
		$scat=@$_POST['scat'];
		$option_class=@$_POST['option_class'];
		$tspecialname=htmlspecialchars($name, ENT_QUOTES);
		$special=htmlspecialchars($_POST['special'], ENT_QUOTES);
		$picURL=htmlspecialchars($_POST['picURL'], ENT_QUOTES);
		$link=htmlspecialchars($_POST['link'], ENT_QUOTES);
		
		$result0=SendQuery ("select name from general_vars where name='$tspecialname' and parent='$scat' and id!=$id");
		if(mysqli_affected_rows($db)<=0)
		{
			$result=SendQuery ("update general_vars set name='$tspecialname', option_class='$option_class', parent='$scat', pos='$position', var='$special', picURL='$picURL', link='$link' where id=$id;");
			$postField1 = Mysql_Update_Multilang('general_vars', $id, $postField1);
		}
		else
		{
			echo("<script>alert('Insertion failed, this \"variable\" already exists');</script>");
		}
		echo '<script>window.location.href= "?page=gvariables"</script>';
		
	}
	
	$result=SendQuery ("select * from general_vars where id='$id'");
	if(mysqli_affected_rows($db)>0)
	{
		$row=mysqli_fetch_array($result);
		$name=htmlspecialchars_decode($row['name']);
		$option_class=htmlspecialchars_decode($row['option_class']);
		$parent=$row['parent'];
		$pos=$row['pos'];
		$var=$row['var'];
		$picURL=$row['picURL'];
		$link=$row['link'];
		
		foreach ($row as $k => $v)
		{
			$postField1[$k] = $v;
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
						Update Variable
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scat">Variable Category</label>
								<div class="col-sm-10" id="sparent">
									<select name="scat" id="scat" class="form-control">
										<option value="0">Select Category</option>
										<?php
											echo getSelectBoxTree1('general_vars', 0, $lanid=0, $withoutFirst=0, $selectedId=$parent, $getArr=0, $orderBy=" pos, id desc"); 
										?>
									</select>
								</div>
							</div>
							<div id='name-box'></div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="option_class">Option Class</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="option_class" value="<?php echo $option_class; ?>" id="option_class"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="picURL">Picture URL</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="picURL" value="<?php echo $picURL; ?>" id="picURL"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="link">Link</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="link" value="<?php echo $link; ?>" id="link"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="special">Var</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="special" value="<?php echo $var; ?>" id="special"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="position">Position</label>
								<div class="col-sm-10">
									<input type="number" class="form-control" id="position" name="position" value="<?php echo $pos; ?>" min="0" value="0">
								</div>
							</div>
							<div id="desc-box">
								<label class="col-sm-2 control-label" for="filedesc">Description</label>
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
	var arr_name =
	{
		Label:"Variable Name",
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
	
	$("#name-box").html(Create_FieldByJSON(arr_name));
	$("#name-box").append( "<div class='form-group'></div>" );
	
	$("#desc-box").html( Create_FieldByJSON(description) );
	$("#desc-box").append( "<div class='form-group'></div>" );
	
	$('#dynamic-table').dataTable({
		"iDisplayLength": 50,
		"bSort": false,
	});
	
	$(document).on("change","#pos",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('gvariables/setpos.php?id='+fileid+'&value='+pos,'');
	});
	
	$(document).ready(function(){
		DynamicFieldsInit();
	});
	
	$("#scat").editableSelect();
	
</script>
