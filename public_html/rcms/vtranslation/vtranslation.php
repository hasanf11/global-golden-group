<?php 
	include_once('connect.php');
	$foldername='vtranslation/';
	
	if(isset($_POST['enumName']))
	{
		$name=htmlspecialchars($_POST['enumName'], ENT_QUOTES);
		$special=htmlspecialchars($_POST['enumSpecial'], ENT_QUOTES);
		
		$result=SendQuery ("select special from enum_lang_general where special='$special'");
		if(mysqli_affected_rows($db)<=0)
		{
			$result=SendQuery ("insert into enum_lang_general (name, special) value ('$name', '$special')");
			$id0=mysqli_insert_id($db);
			
			foreach($_POST['enumTrans'] as $k => $v)
			{
				$translation=htmlspecialchars($v,ENT_QUOTES);
				$langaugeId=htmlspecialchars($_POST['languageId'][$k],ENT_QUOTES);
				
				$result=SendQuery ("insert into enum_lang_detail (enumId, languageId, translation) value ('$id0', '$langaugeId', '$translation')");
				
			}

			echo '<script>window.location.href= "?page=vtranslation"</script>';
		}
		else
		echo("<script>alert('Insertion Failed, This name already exists');</script>");
	}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create Translation Variable
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="enumSpecial">VarName</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="enumSpecial"  required/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="enumName">Default Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="enumName" required/>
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
											
											echo '<div class="input-group">';
											
											if($direction=='ltr')
											echo '<span class="input-group-addon">'.$name.'</span>';
											
											echo '<input type="text" class="form-control"  dir="'.$direction.'" name="enumTrans[]" id="tspecialname" required><input type="hidden" name="languageId[]" readonly value="'.$id.'">';
											
											if($direction=='rtl')
											echo '<span class="input-group-addon">'.$name.'</span>';
											
											echo '</div>';
										}
									?>
								</div>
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
						View Translation Variables
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<input type="hidden" id="includefiles" name="includefiles">
								<button type="button" class="btn btn-danger deleteSelected" style="display:inline"><i class="fa fa-trash"></i> Delete Selected</button>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th><input type="checkbox" id="selectall" title="Select All"></th>
										<th>ID</th>
										<th>Variable name</th>
										<th>VarName</th>
										<th>Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
										$result=SendQuery ("select * from enum_lang_general order by id desc");
										while($row=mysqli_fetch_array($result))
										{
											$id=$row['id'];
											$name=$row['name'];
											$special=$row['special'];
											
											echo '<tr id="tr'.$id.'" class="trtable">
											<td><input type=checkbox class="check" id="'.$id.'" value="'.$id.'"></td>
											<td>'.$id.'</td>
											<td>'.$name.'</td>
											<td>'.$special.'</td>
											';
											
											echo '<td class="operations">
											<button type="button" class="btn btn-danger fa fa-times" name="delete" onclick="deleteITEM(\''.$foldername.'vtranslation_delete.php\',\''.$id.'\')"></button>
											<a href="?page=vtranslation&subpage=edit&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>
											</td>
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
	$('#dynamic-table').dataTable({
		"iDisplayLength": 50,
		"aoColumnDefs": [
		{ "bSortable": false, "aTargets": [ -1 ] },
		{"bSearchable": false, "aTargets": [-1]}
		],
		"aaSorting": [[ 1, "desc" ]]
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