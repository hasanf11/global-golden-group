<?php
include_once('connect.php');
if ( isset ($_REQUEST['rebuild']) ) Create_fieldsFile();
$isTrash = @$_GET['trash'] == 1;
if (! $isTrash)
{
	$q = "select count(Id) c from `system_fields` where `Trash` = '1'";
	$res = SendQuery ( $q);
	$row = mysqli_fetch_assoc($res);
	if ($row['c'] > 0) $TrashCount = " ({$row['c']})";
}

?>
<style>
.btns-holder
{
	display: flex;
}
.btns-holder div
{
	padding: 2px 5px;
}
</style>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Fields <?php if ($isTrash) echo "| Trash"; ?>
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<?php if ($isTrash) { ?>
								<a href="?page=fields"><button type="button" class="btn btn-info"><i class="fa fa-arrow-left"></i> back</button></a>
								<button type="button" class="btn btn-danger deleteAll"><i class="fa fa-trash"></i> clear trash</button>
								<?php } else { ?>
								<a href="?page=fields&subpage=new"><button type="button" class="btn btn-primary"><i class="fa fa-plus"></i> New Field</button></a>
								<a href="?page=fields&trash=1"><button type="button" class="btn btn-danger"><i class="fa fa-trash"></i> Trash<?php echo  @$TrashCount; ?></button></a>
								<?php } ?>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th width="70">ID</th>
										<th>Name</th>
										<th>Column</th>
										<th>Type</th>
										<th>Class</th>
										<th>Option</th>
										<th>Value</th>
										<th>Parameter</th>
										<th>ShowColumn</th>
										<th>Active</th>
										<th class="sorting_disabled" style="width:53px;">Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
									$attTypeName = [];
									$arrType = getGVAR('fieldsTypes');
									foreach ($arrType['name'] as $k => $v)
									{
										$attTypeName[$arrType['id'][$k]] = $v;
									}

									$attTypeOption = [];
									$arrType = getGVAR('Select_Options');
									if ( isset ($arrType['name']) )
									{
										foreach ($arrType['name'] as $k => $v)
										{
											$attTypeOption[$arrType['id'][$k]] = $v;
										}
									}

									if ( $isTrash )
										$q = "select * from `system_fields` where `Trash` = '1' order by `Id`";
									else
										$q = "select * from `system_fields` where not `Trash` = '1' order by `Id`";
									$res = SendQuery ( $q);
									while ( $row = mysqli_fetch_assoc($res) )
									{
										$fieldType = @$attTypeName[$row['Type']];
										$fieldOption = @$attTypeOption[$row['Option']];
										$isActive = ($row['Active'] == 1?" checked ":"");
										$isMultiLang = ($row['MultiLang'] == 1?" checked ":"");
										$isShowColumn = ($row['ShowColumn'] == 1?" checked ":"");

										$id = $row['Id'];
										echo "<tr id='tr$id'>";
										echo "<td>$id</td>";
										echo "<td>{$row['Name']}</td>";
										echo "<td>{$row['ColumnName']}</td>";
										echo "<td>{$fieldType}</td>";
										echo "<td>{$row['Class']}</td>";
										echo "<td>{$fieldOption}</td>";
										echo "<td>{$row['Value']}</td>";
										echo "<td>{$row['Parameter']}</td>";
										echo "<td><span class='hide'>".($row['Active'] == 1?"ShowColumn":"")."</span><input type=checkbox onclick='activateITEM(\"fields/active.php\",\"{$id}\",this.checked,\"ShowColumn\")' {$isShowColumn}></td>";
										echo "<td><span class='hide'>".($row['Active'] == 1?"active":"")."</span><input type=checkbox onclick='activateITEM(\"fields/active.php\",\"{$id}\",this.checked,\"Active\")' {$isActive}></td>";
										echo "<td class='operations btns-holder'>";
										if ($isTrash)
										{
											echo "<div><button type='button' class='btn btn-primary fa fa-recycle restoreFile' itemId='$id' title='Restore'></button></div>";
											echo "<div><button type='button' class='btn btn-danger fa fa-times deleteFile' trash='1' itemId='$id'></button></div>";
										}
										else
										{
											echo "<div><a href='?page=fields&subpage=edit&id=$id' class='btn btn-info fa fa-pencil'></a></div>";
											echo "<div><button type='button' class='btn btn-danger fa fa-trash deleteFile' trash='0' itemId='$id'></button></div>";
										}

										echo "</td>";

										echo "</tr>";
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
	var SubFolder = "fields";
	
	$(document).on("click",".deleteAll",function()
	{
		deleteITEM(SubFolder+'/delete.php',0,"deleteall");
	});	
	
	$(document).on("click",".deleteFile",function()
	{
		itemId=$(this).attr("itemId");
		trash=$(this).attr("trash");
		
		if(trash==0)
			deleteITEM(SubFolder+'/delete.php',itemId,"trash");
		else
			deleteITEM(SubFolder+'/delete.php',itemId,"delete");
	});	
	
	$(document).on("click",".deleteSelected",function()
	{
		itemId=$("#includefiles").val();
		trash=$(this).attr("trash");
		
		if(itemId!='')
		{
			if(trash==0)
				deleteITEM(SubFolder+'/delete.php',itemId,"trash");
			else if(trash==1)
				deleteITEM(SubFolder+'/delete.php',itemId,"delete");
		}
		else
			alert('No File Selected');
	});
	
	$(document).on("click",".restoreSelected",function()
	{
		itemId=$("#includefiles").val();
		
		if(itemId!='')
		{
			deleteITEM(SubFolder+'/delete.php',itemId,"restore");
		}
		else
			alert('No File Selected');
	});	
	
	$(document).on("click",".restoreFile",function(){
		itemId=$(this).attr("itemId");
		deleteITEM(SubFolder+'/delete.php',itemId,"restore");
	});	
	
	$('#dynamic-table').dataTable( {
		"iDisplayLength": 50,
		"aoColumnDefs": [
		{ "bSortable": false, "aTargets": [ -1 ] },
		{"bSearchable": false, "aTargets": [-1]}
		],
		"aaSorting": [[ 1, "desc" ]]
	});
	
	$(document).on("change","#pos",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('sections/setpos.php?id='+fileid+'&value='+pos,'');
	});	
	
	$(document).on("change","#special",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('sections/setspecial.php?id='+fileid+'&value='+pos,'');
	});
	
	$(document).on('click','.mediaManagerBtn' , function()
	{
		id=$(this).attr('myid');
		popUpWindow('<?php echo $website; ?>rcms/?page=media_manager&subpage=files&getdata=3&dataid=0&shadow=1&categoryid='+id, '', '');
	});
	
	$("#sadmintype").editableSelect();
</script>