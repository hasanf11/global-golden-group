<?php
	include_once('connect.php');
	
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
			
			header('location:'.$_SERVER['REQUEST_URI']);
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
						<a href="?page=media_manager&subpage=folders"><button type="button" class="btn btn-info "><i class="fa fa-folder"></i>  Back To Folder Manager</button></a>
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
	</section>
</section>
<script>

	$("#scat").editableSelect();

</script>