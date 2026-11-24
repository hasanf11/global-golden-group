<?php
include_once('connect.php');
$id = $_GET['id'];

$res = SendQuery ("select * from users where id='$id'");
if( RowsCount($res)>0 ) {
	$row=Fetch($res);
	$name=$row['name'];
	$username=$row['username'];
	$admintype=$row['typeid'];
	$cactive=$row['active'];
	$password=$row['password'];
}


if(isset($_REQUEST['tname']))
{
	if(isset($_REQUEST['tname']))
		$name=htmlspecialchars($_REQUEST['tname'], ENT_QUOTES);
	else
		$name='';

	if(isset($_REQUEST['tusername']))
		$username=htmlspecialchars($_REQUEST['tusername'], ENT_QUOTES);
	else
		$username='';

	if(isset($_REQUEST['sadmintype']))
		$admintype=$_REQUEST['sadmintype'];
	else
		$admintype='';

	if(isset($_REQUEST['cactive']))
		$cactive=1;
	else
		$cactive=0;

	if(isset($_REQUEST['tpassword']))
		$password=$_REQUEST['tpassword'];
	else
		$password='';

	$result=SendQuery ("select typeid, username from users where typeid=$admintype and username='$username' and id<>$id");
	$nbrow=mysqli_affected_rows($db);
	if($nbrow<=0)
	{
		$result=SendQuery ("update users set typeid=$admintype, name='$name', username='$username',password='$password' where id=$id");

		echo '<script>window.location.href= "?page=users"</script>';
	}
	else
		echo("<script>alert('Updating Failed, This user already exists');</script>");


}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Edit User
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tname">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="tname" id="tname" required value="<?php echo $name; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tusername">Username</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="tusername" id="tusername" required value="<?php echo $username; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="tpassword">Password</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="tpassword" id="tpassword" required value="<?php echo $password; ?>">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="cactive">Active</label>
								<div class="col-sm-10">
									<input type="checkbox" id="cactive" name="cactive" <?php if($cactive==1) echo 'checked'; ?> >
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="sadmintype">Type</label>
								<div class="col-sm-10">
									<select id="sadmintype" name="sadmintype" class="form-control">
										<?php
										$result=SendQuery ("select id,name from usertype");
										while($row=mysqli_fetch_array($result))
										{
											$selected="";
											if($row['id']==$admintype)
												$selected="selected";

											echo '<option value="'.$row['id'].'" '.$selected.'>'.$row['name'].'</option>';
										}
										?>
									</select>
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
	
	$("#sadmintype").editableSelect();
</script>					