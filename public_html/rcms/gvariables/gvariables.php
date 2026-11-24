<?php 
	include_once('connect.php');
	
	$foldername='gvariables/';

	$scat=intval(@$_REQUEST['scat']);
	
	$trash = (isset($_GET['trash']) ? 1 : 0 );
	$isTrash = $trash == 1;
	if (! $isTrash)
	{
		$q = "select count(Id) c from `general_vars` where `Trash` = '1'";
		$res = SendQuery ( $q);
		$row = mysqli_fetch_assoc($res);
		if ($row['c'] > 0) $TrashCount = " ({$row['c']})";
	}
	
	$postField1 = [];
	$postField1['name'] = "";
	$postField1['description'] = "";
	
	if(isset($_POST['fields']))
	{
		$position=@$_POST['position'];
		$tspecialname=htmlspecialchars($_POST['fields']['name'], ENT_QUOTES);
		//$tspecialname_ar=htmlspecialchars($_POST['tspecialname_ar'], ENT_QUOTES);
		$option_class=htmlspecialchars($_POST['option_class'], ENT_QUOTES);
		$picURL=htmlspecialchars($_POST['picURL'], ENT_QUOTES);
		$link=htmlspecialchars($_POST['link'], ENT_QUOTES);
		$special=htmlspecialchars($_POST['special'], ENT_QUOTES);
		
		$result0=SendQuery ("select name from general_vars where name='$tspecialname' and parent='$scat'");
		if(mysqli_affected_rows($db)<=0)
		{
			$isPrivate = (@$mUserTypeId == 99 ? 1 : 0 );
			$result=SendQuery ("insert into general_vars (`name`,`option_class`,`parent`,`pos`,`var`,`picURL`,`link`,`NeedPermission`) values ('$tspecialname','$option_class','$scat','$position','$special','$picURL','$link', '$isPrivate')");
			$id=mysqli_insert_id($db);
			$postField1 = Mysql_Update_Multilang('general_vars', $id, $postField1);
			
			echo '<script>window.location.href= "?page=gvariables"</script>';
		}
		else
		{
			echo("<script>alert('Insertion failed, this \"variable\" already exists');</script>");
		}
		
	}
	
?>
<script src="js/fields-create.js"></script>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row" style="<?php if($isTrash) echo 'display:none' ?>" >
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create Variable
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post" enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scat">Variable Category</label>
								<div class="col-sm-10" id="sparent">
									<select name="scat" id="scat" class="form-control">
										<option value="0">Select Category</option>
										<?php
											echo getSelectBoxTree1('general_vars', 0, $lanid=0, $withoutFirst=0, $selectedId=$scat, $getArr=0, $orderBy=" pos, id desc"); 
										?>
									</select>
								</div>
							</div>
							<div id='name-box'></div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="picURL">Picture URL</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="picURL" id="picURL"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="link">Link</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="link" id="link"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="special">Var</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="special" id="special"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="option_class">Option Class</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="option_class" id="option_class"/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="position">Position</label>
								<div class="col-sm-10">
									<input type="number" class="form-control" id="position" name="position" min="0" value="0">
								</div>
							</div>
							<div id="desc-box">
								<label class="col-sm-2 control-label" for="filedesc">Description</label>
							</div>
							
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Add Variable</button>
						</form>
					</div>
				</section>
			</div>
		</div>
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Variable
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<?php
									if ($isTrash)
									echo '<a href="?page=gvariables"><button type="button" class="btn btn-info"><i class="fa fa-arrow-left"></i> back</button></a>';	
									else	
									echo '<a href="?page=gvariables&trash=1"><button type="button" class="btn btn-danger"><i class="fa fa-trash"></i> Trash '.@$TrashCount.'</button></a>';
								?>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Variable name</th>
										<th>Option Class</th>
										<th>Link</th>
										<th>Var</th>
										<?php if (@$mUserTypeId == 99) echo "<th>Private</th>"?>
										<th>Position</th>
										<th style="width:53px;">Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
										if($trash==1)
										{
											$res=SendQuery("select id, name from general_vars where trash='$trash'");
											while($row=Fetch($res))
											{
												$arrData['id'][]=$row['id'];
												$arrData['name'][]=$row['name'];
											}
										}
										else
										$arrData=getSelectBoxTree1('general_vars', $id=0, $lanid=0, $withoutFirst=0, $selectedId=0, $getArr=1, $orderBy=" pos , id desc", $exclude='', $include='', $xtrash=0);
										
										if(is_array(@$arrData))
										foreach($arrData['id'] as $k => $v)
										{
											$id=$v;
											$name=$arrData['name'][$k];
											
											echo '<tr id="tr'.$id.'">
											<td>'.$id.'</td>
											<td>'.$name.'</td>';
											
											
											$result=SendQuery ("select * from general_vars where id='$id'");
											if(mysqli_affected_rows($db)>0)
											{
												$row=mysqli_fetch_array($result);
												$pos=$row['pos'];
												$special=$row['var'];
												$link=htmlspecialchars_decode($row['link']);
												$OptionClass=htmlspecialchars_decode($row['option_class']);
												$isActive = ($row['NeedPermission'] == 1?" checked ":"");
											}
											
											echo '<td>'.$OptionClass.'</td>';
											echo '<td>'.$link.'</td>';

											echo '<td>'.$special.'</td>';
											if (@$mUserTypeId == 99) echo "<td><span class='hide'>".($row['NeedPermission'] == 1?"Private":"Public")."</span><input type=checkbox onclick='activateITEM(\"gvariables/active.php\",\"{$id}\",this.checked,\"active\")' {$isActive}></td>";
											
											echo '<td><input type="number" id="pos" fileid="'.$id.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.@$pos.'"></td>';
											
											echo '<td class="operations">';
											
											if(@$mUserTypeId!='' and @$mUserTypeId!=0)
											{
												echo ' <button type="button" class="btn btn-danger fa fa-times deleteFile" trash="'.$trash.'" itemId="'.$id.'"></button>';
											}
											
											if($trash==1)
											{
												
												echo ' <button type="button" class="btn btn-primary fa fa-recycle restoreFile" itemId="'.$id.'" title="Restore"></button>';
											}
											
											if($trash==0)
											echo '<a href="?page=gvariables&subpage=edit&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>';
											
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
	<?php // echo "var lll = {$mUserTypeId};\n"; ?>
	<?php echo Create_fieldsFile(); ?>
	<?php echo Create_languagesFile(); ?>
	var arr_row = [];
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
	
	$(document).on("click",".deleteFile",function()
	{
		itemId=$(this).attr("itemId");
		trash=$(this).attr("trash");
		
		if(trash==0)
		deleteITEM('gvariables/trash.php',''+itemId+'');
		else
		deleteITEM('gvariables/delete.php',''+itemId+'');
	});	
	
	$(document).on("click",".restoreFile",function(){
		itemId=$(this).attr("itemId");
		deleteITEM('gvariables/restore.php',''+itemId+'');
	});	
	
	$(document).on("change","#pos",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('<?php echo $foldername; ?>setpos.php?id='+fileid+'&value='+pos,'');
	});
	
	$(document).ready(function(){
		DynamicFieldsInit();
	});
	
	$("#scat").editableSelect();
	
</script>	