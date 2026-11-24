<?php
	include_once('connect.php');
	$id=floor($_GET['id']);
	$result=SendQuery ("select id, name, parent from media_folders where id='$id'");
	while($row=mysqli_fetch_array($result))
	{
		$id=$row['id'];
		$parent=$row['parent'];
		$name=htmlspecialchars_decode($row['name']);
	}
	
	if(isset($_POST['folderName']))
	{
		$folderName=htmlspecialchars($_POST['folderName'], ENT_QUOTES);
		$scatfolder=$_POST['scat'];
		
		
		$result0=SendQuery ("select name from  media_folders where name='$folderName' and parent='$scatfolder' and id!='$scatfolder'");
		
		if(mysqli_affected_rows($db)>0)
		echo("<script>alert('Update Failed, This folder already exist')</script>");
		else
		{  	
			$result=SendQuery ("update media_folders set name='$folderName', parent='$scatfolder' where id='$id'");
			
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
						Edit Folder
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
											echo getSelectBoxTree1('media_folders',0,0,0,@$parent,0,"id",$id); 
										?>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="folderName">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="folderName" id="folderName" value="<?php echo @$name; ?>" required>
								</div>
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

	$("#scat").editableSelect();
	
</script>