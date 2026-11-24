<?php
include_once('connect.php');

$isTrash = @$_GET['trash'] == 1;
if (! $isTrash)
{
	$q = "select count(Id) c from `system_template` where `Trash` = '1'";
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
						View Template <?php if ($isTrash) echo "| Trash"; ?>
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<?php if ($isTrash) { ?>
								<a href="?page=templates"><button type="button" class="btn btn-info"><i class="fa fa-arrow-left"></i> back</button></a>
								<a href="?page=templates&trash=1"><button type="button" class="btn btn-danger deleteAll"><i class="fa fa-trash"></i> clear trash</button></a>
								<?php } else { ?>
								<a href="?page=templates&subpage=new"><button type="button" class="btn btn-primary"><i class="fa fa-plus"></i> New Template</button></a>
								<a href="?page=templates&trash=1"><button type="button" class="btn btn-danger"><i class="fa fa-trash"></i> Trash<?php echo  @$TrashCount; ?></button></a>
								<?php } ?>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Name</th>
										<th>Column JSON</th>
										<th>Link</th>
										<th>Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
									if ( $isTrash ) {
										$q = "select * from `system_template` where `Trash` = '1' order by `Id`";
									} 
									else {
										$q = "select * from `system_template` where not `Trash` = '1' order by `Id`";
									}
									$res = SendQuery ( $q);
									while ($row=Fetch($res)) {

										$id = $row['Id'];
										$FieldsArr=array();
										$res1=SendQuery("select sf.`Name` name
											from `system_template_fields` stf, `system_fields` sf  
											where stf.`tempid`='$id' and stf.`fieldid`=sf.`Id`");
										while($row1=Fetch($res1)) {
											$FieldsArr[]=$row1['name'];
										}
										$Fields=implode(', ', $FieldsArr);
										echo "<tr id='tr$id'>";
										echo "<td>$id</td>";
										echo "<td>{$row['Name']}</td>";
										echo "<td>$Fields</td>";
										echo "<td>{$row['Design']}</td>";
										echo "<td class='operations btns-holder'>";
										if ($isTrash)
										{
											echo "<div><button type='button' class='btn btn-primary fa fa-recycle restoreFile' itemId='$id' title='Restore'></button></div>";
											echo "<div><button type='button' class='btn btn-danger fa fa-times deleteFile' trash='1' itemId='$id'></button></div>";
										}
										else
										{
											echo "<div><a href='?page=templates&subpage=edit&id=$id' class='btn btn-info fa fa-pencil'></a></div>";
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
	var SubFolder = "templates";
	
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
</script>																										