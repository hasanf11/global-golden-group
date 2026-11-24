<?php
	include_once('connect.php');
	$id= $_GET['id'];
	
	$id=$_REQUEST['id'];
	$result=SendQuery ("select * from language where id='$id'");
	if(mysqli_affected_rows($db)>0)
	{
		$row=mysqli_fetch_array($result);
		$landir=$row['direction'];
		$language=$row['name'];
		$piclanguage0=$row['flag'];
		$cactive=$row['active'];
		$langTag=$row['tag'];
	}
	
	if(isset($_REQUEST['tlanguage']))
	{
		
		$id=$_REQUEST['id'];
		
		$landir=$_REQUEST['landir'];
		$language=htmlspecialchars($_REQUEST['tlanguage'], ENT_QUOTES);
		
		if(isset($_REQUEST['cactive']))
		$cactive=1;
		else
		$cactive=0;
		
		$result=SendQuery ("select id,name from language where name='$language' and id<>$id");
		$nbrow=mysqli_affected_rows($db);
		
		if($nbrow<=0)
		{	
			$upval='';
			if($_FILES['piclanguage']['name'][0]!='')
			{
				$arr_uploadfiles=uploadFile('piclanguage', 'jpg,png',$sitesdata.'languages/');
				
				foreach($arr_uploadfiles as $upval)
				{
					if((strstr($upval, 'Error!')==false))
					{
						//$upval Filled
					}
					else
					{
						echo("<script>alert('Upload Image Failed, ".str_replace('<br>','\n',$upval)."');</script>");	
						$upval='';
					}
				}
			}
			
			
			if($upval=="")
			$upval=$piclanguage0;
			else if($piclanguage0!="")
			unlink($sitesdata."languages/".$piclanguage0);
			
			$q = "update language set name='$language',flag='$upval', direction='$landir', active='$cactive' where id=$id";
			$result=SendQuery ($q);
			
			$q = "select * from language where id=$id";
			$res=SendQuery ($q);
			$row = mysqli_fetch_assoc($res);
			
			//Create_languagesFile();
			
			if ( $cactive == 1 )
			Create_lang_Multilang($row['tag']);
			
			echo '<script>window.location.href= "?page=languages"</script>';
		}
		else
		echo("<script>alert('Updating Failed, This language already exists');</script>");
	}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Edit Language
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tlanguage">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="tlanguage" id="tlanguage" required value="<?php echo @$language; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="piclanguage">Flag</label>
								<div class="col-sm-10">
									<span class="form-control"><?php if($piclanguage0!='') echo '<a href="'.$sitepath.$sitesdata.'languages/'.$piclanguage0.'"  rel="lightbox[language]" target="_blank"><img border="1" src="'.$sitepath.$sitesdata.'languages/'.$piclanguage0.'" style="max-height:20px"></a>'; ?></span>
									<input type="file" class="form-control" name="piclanguage[]" id="piclanguage" accept="image/jpeg, image/png" />
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="landir">Direction</label>
								<div class="col-sm-10">
									<select class="form-control" id="landir" name="landir">
										<option v1="ltr" value="ltr" <?php if($landir=='ltr') echo 'selected'; ?>>LTR</option>
										<option v1="rtl" value="rtl" <?php if($landir=='rtl') echo 'selected'; ?>>RTL</option>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="cactive">Active</label>
								<div class="col-sm-10">
									<input type="checkbox" id="cactive" name="cactive" <?php if($cactive==1) echo 'checked'; ?>>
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
	$('#dynamic-table').dataTable( {
		"aoColumnDefs": [
		{ "bSortable": false, "aTargets": [ -1 ] },
		{"bSearchable": false, "aTargets": [-1]}
		],
		"aaSorting": [[ 0, "desc" ]]
	});
	
	$("#landir").editableSelect();
</script>					