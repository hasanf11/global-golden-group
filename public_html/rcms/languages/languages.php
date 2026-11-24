<?php 
	include_once('connect.php');
	$foldername='languages/';
	
	if(isset($_POST['tlanguage']))
	{
		$language=htmlspecialchars($_POST['tlanguage'], ENT_QUOTES);
		$landir=$_POST['landir'];
		$langTag=@$_POST['langTag'];
		
		if(isset($_POST['cactive']))
		$cactive=1;
		else
		$cactive=0;
		
		$result=SendQuery ("select name from language where name='$language'");
		$nbrow=mysqli_affected_rows($db);
		
		if($nbrow<=0)
		{
			$originalName='';
			
			if($_FILES['piclanguage']['name'][0]!='')
			{
				$arr_uploadfiles=uploadFile('piclanguage', 'jpg,jpeg,png',$sitesdata.'languages/');
				
				foreach($arr_uploadfiles as $upval)
				{
					if((strstr($upval, 'Error!')==false))
					{	
						$name=substr($upval,0,-4);
						$originalName=$upval;
					}
					else
					$upErr.=$upval;
					
					echo $originalName;
				}
			}
			
			$result=SendQuery ("insert into language (name,flag, direction, active, tag) values('$language','$originalName', '$landir','$cactive', '$langTag')");
			
			if ( $cactive == 1 )
			Create_lang_Multilang($langTag);
			
			echo '<script>window.location.href= "?page=languages"</script>';			
		}
		else
		echo("<script>alert('Insertion Failed, This language or the folder already exists');</script>");
	}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create Language
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post"enctype="multipart/form-data">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tlanguage">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="tlanguage" id="tlanguage" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="langTag">Tag</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="langTag" id="langTag" required value="<?php echo @$langTag; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="piclanguage">Flag</label>
								<div class="col-sm-10">
									<input type="file" class="form-control" name="piclanguage[]" id="piclanguage" accept="image/jpeg, image/png" />
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="landir">Direction</label>
								<div class="col-sm-10">
									<select class="form-control" id="landir" name="landir">
										<option v1="ltr" value="ltr">LTR</option>
										<option v1="rtl" value="rtl">RTL</option>
									</select>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="cactive">Active</label>
								<div class="col-sm-10">
									<input type="checkbox" id="cactive" name="cactive">
								</div>
							</div>
							
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Add Language</button>
						</form>
					</div>
				</section>
			</div>
		</div>
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Language
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Name</th>
										<th>Flag</th>
										<th>Direction</th>
										<th>Active</th>
										<th class="sorting_disabled" style="width:53px;">Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
										
										$result=SendQuery ("select id, name, flag, direction, active from language order by name");
										while($row=mysqli_fetch_array($result))
										{
											$id=$row['id'];
											$language=htmlspecialchars_decode($row['name']);
											$landir=$row['direction'];
											$piclanguage=$row['flag'];
											
											if($piclanguage!='')
											$piclanguage=$sitesdata.'languages/'.$piclanguage;
											
											$toactive=$row['active'];
											
											if($toactive==1)
											$checkedactive='checked';
											else
											$checkedactive='';
											
											if($piclanguage!='')
											{
												if($piclanguage!=''  and is_file($piclanguage))
												{
													$w=30; $h='';
													$newImg=resizeimg($piclanguage,$sitesdata.'media_resize/',$w,$h);
												}
												else
												{
													$newImg=$sitesdata.'languages/nolang.jpg';
												}
												
												$str_pic='<a href="'.$piclanguage.'" rel="lightbox[language'.$id.']"><img border="1" src="'.$newImg.'" style="max-width:30px" ></a>';
											}
											else
											$str_pic='';
											
											echo '<tr id="tr'.$id.'">
											<td>'.$id.'</td>
											<td>'.$language.'</td>
											<td><span class="hide">'.$language.'</span>'.$str_pic.'</td>
											<td>'.strtoupper($landir).'</td>
											<td><span class="hide">'.$toactive.'</span><input type="checkbox" onclick="activateITEM(\''.$foldername.'languages_activate.php\',\''.$id.'\',this.checked)" '.$checkedactive.' ></td>
											
											<td class="operations">
											<button type="button" class="btn btn-danger fa fa-times" name="delete" onclick="deleteITEM(\''.$foldername.'languages_delete.php\',\''.$id.'\')"></button>
											<a href="?page=languages&subpage=edit&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>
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
	$('#dynamic-table').dataTable( {
		"aoColumnDefs": [
		{ "bSortable": false, "aTargets": [ -1 ] },
		{"bSearchable": false, "aTargets": [-1]}
		],
		"aaSorting": [[ 0, "desc" ]]
	});
	
	$("#landir").editableSelect();
</script>							