<?php
	include_once('connect.php');
	$foldername='media_manager/';
	if(isset($_POST['folderName']))
	{
		$folderName=htmlspecialchars($_POST['folderName'], ENT_QUOTES);
		$scat=$_POST['scat'];
		
		
		$result0=SendQuery ("select name from  media_folders where name='$folderName' and parent='$scat' ");
		if(mysqli_affected_rows($db)>0)
		echo("<script>alert('Insert Failed, This folder already exist')</script>");
		else
		{  
			$result=SendQuery ("insert into media_folders (name,parent) value ('$folderName','$scat')");
			
			echo '<script>window.location.href= "?page=media_manager&subpage=folders"</script>';
		}
	}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create Folder
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="scat">Folder Parent</label>
								<div class="col-sm-10" id="Folderparent">
									<select name="scat" id="scat" class="form-control">
										<option value="0">Select Parent</option>
										<?php
											echo getSelectBoxTree1('media_folders',0,0,0,0,0,"id"); 
										?>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="folderName">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="folderName" id="folderName" required>
								</div>
							</div>
							
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Add Folder</button>
						</form>
					</div>
				</section>
			</div>
		</div>
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Folders
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Folder Name</th>
										<th>Files</th>
										<th class="sorting_disabled" style="width:53px;">Operations</th>
									</tr>
								</thead>
								<tbody></tbody>
							</table>
						</div>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>	
<script>
	var kkk = $('#dynamic-table').DataTable(
	{
		"aoColumnDefs": [{"bSortable":false,"aTargets":[-1], "width": "200px"},{"bSearchable":false,"aTargets":[-1]}],
		"iDisplayLength": 10,
		responsive: true,
		"aaSorting": [[ 1, "desc" ]],
		"autoWidth":false,
		dom: 'Bfrtip',
		ajax: 'media_manager/ajax_folder.php',
		bServerSide: true,
		bProcessing: true,
		language: { search: "", searchPlaceholder: "ابحث هنا" },
		columns: [{ data: 'id'},{ data: 'name'},{ data: 'files'},{data: 'operator'}],
		buttons: 
		[
		'csvHtml5',
		{
			extend: 'print',
			//text: 'Print current page',
			autoPrint: true,
			exportOptions: {
				columns: ':visible',
			},
			customize: function (win) {
				var header = $("<div><img src='<?php echo @$mWebLink; ?>img/header.jpg' width='100%'></div>").css('text-align','center');
				var footer = $("<div style='display:none'>footer</div>").css('text-align','center');
				
				$(win.document.body).find('table').addClass('display').css('font-size', '12px');
				$(win.document.body).find('table td').css('padding', '5px');
				$(win.document.body).find('table th').css('padding', '5px');
				$(win.document.body).find('tr:nth-child(odd) td').each(function(index){
					$(this).css('background-color','#eee');
				});
				$(win.document.body).find('h1').replaceWith(header);
				$(win.document.body).find('table').after(footer);
			}
		}
		]
	});
	
	$('#dynamic-table1').dataTable( {
		"iDisplayLength": 50,
		"bSort": false,
	});
	
	$("#scat").editableSelect();

</script>