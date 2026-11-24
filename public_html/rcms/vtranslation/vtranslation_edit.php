<?php 
	include_once('connect.php');
	$foldername='vtranslation/';
	
	if(isset($_GET['id']))
	{
		$id0=$_GET['id'];
		
		$result=SendQuery ("select name, special from enum_lang_general where id=$id0");
		if(mysqli_affected_rows($db)>0)
		{
			$row=mysqli_fetch_array($result);
			$name0=htmlspecialchars_decode($row['name']);
			$special0=htmlspecialchars_decode($row['special']);
		}
	}
	
	if(isset($_POST['enumName']))
	{
		$name=htmlspecialchars($_POST['enumName'], ENT_QUOTES);
		$special=htmlspecialchars($_POST['enumSpecial'], ENT_QUOTES);
		
		$result=SendQuery ("select special 
		from enum_lang_general
		where special='$special' and id!=$id0");
		if(mysqli_affected_rows($db)<=0)
		{
			$result=SendQuery ("update enum_lang_general set name='$name', special='$special' where id=$id0");
			$result=SendQuery ("delete from enum_lang_detail where enumId=$id0");

			foreach($_POST['enumTrans'] as $k => $v)
			{
				$translation=htmlspecialchars($v,ENT_QUOTES);
				$langaugeId=htmlspecialchars($_POST['languageId'][$k],ENT_QUOTES);
				if($translation!='')
				$result=SendQuery ("insert into enum_lang_detail (enumId, languageId, translation) value ('$id0', '$langaugeId', '$translation')");
			}
			echo '<script>window.location.href= "?page=vtranslation"</script>';
		}
		else
		echo("<script>alert('Update Failed, This name already exists');</script>");
	}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Update Translation Variable
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="enumSpecial">VarName</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="enumSpecial" value="<?php echo $special0; ?>" required/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="enumName">Default Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="enumName" required value="<?php echo $name0; ?>" />
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tspecialname">Translation</label>
								<div class="col-sm-10">
									<?php
										$result=SendQuery ("select id, name, direction from language where active=1");
										while($row=mysqli_fetch_array($result))
										{
											$id=$row['id'];
											$direction=$row['direction'];
											$name=htmlspecialchars_decode($row['name']);
											
											$result1=SendQuery ("select translation from enum_lang_detail where languageId=$id and enumId=$id0");
											if(mysqli_affected_rows($db)>0)
											{
												$row1=mysqli_fetch_array($result1);
												$translation0=$row1['translation'];
											}
											
											echo '<div class="input-group">';
											
											if($direction=='ltr')
											echo '<span class="input-group-addon">'.$name.'</span>';
											
											echo '<input type="text" class="form-control"  dir="'.$direction.'" name="enumTrans[]" id="tspecialname" required value="'.@$translation0.'" ><input type="hidden" name="languageId[]" readonly value="'.$id.'">';
											
											if($direction=='rtl')
											echo '<span class="input-group-addon">'.$name.'</span>';
											
											echo '</div>';
										}
									?>
								</div>
							</div>
							
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="cancel">Update</button>
						</form>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>	
<script>
	$('#dynamic-table').dataTable({
		"iDisplayLength": 50,
		"aoColumnDefs": [
		{ "bSortable": false, "aTargets": [ -1 ] },
		{"bSearchable": false, "aTargets": [-1]}
		],
		"aaSorting": [[ 0, "desc" ]]
	});
	
	var arr_checked=new Array();
	$(document).on("click",".check",function()
	{
		id=$(this).attr('id');
		ischeck=$(this).prop('checked');
		
		if(ischeck==true)
		{
			a=arr_checked.indexOf(id);
			if(a<0)
			arr_checked.push(id);
		}
		else
		{
			a=arr_checked.indexOf(id)
			if(a>=0)
			arr_checked.splice(a, 1);
		}
		$('#includefiles').val(arr_checked.join(','));	
	});
	
	$(document).on("click","#selectall",function()
	{
		var ischeck=$(this).prop('checked');
		
		if(ischeck==true)
		ischeck=false;
		else
		ischeck=true;
		
		$(".check").prop('checked', ischeck);
		$(".check").each(function() 
		{
			id=$(this).attr('id');
			$(this).click();
		});
		
	});	
	
	$(document).on("click",".deleteSelected",function()
	{
		itemId=$("#includefiles").val();
		trash=$(this).attr("trash");
		
		if(itemId!='')
		{
			deleteITEM('<?php echo $foldername; ?>vtranslation_delete.php',''+itemId+'');
		}
		else
		alert('No File Selected');
	});
</script>																			