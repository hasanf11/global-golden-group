<?php 
include_once('connect.php');
$name="";
$username="";
$typeid="";
$foldername='users/';

if(isset($_POST['username']))
{
	$name=htmlspecialchars(@$_POST['name'], ENT_QUOTES);
	$username=htmlspecialchars(@$_POST['username'], ENT_QUOTES);
	$password=@$_POST['password'];

	if(isset($_POST['active']))
		$active=1;
	else
		$active=0;

	if(isset($_POST['typeid']))
		$typeid=$_POST['typeid'];

	$res = SendQuery("select username from users where username='$username'");
	if( RowsCount($res)==0 ) {
		SendQuery ("insert into users (typeid,name,username,password, active) values($typeid,'$name','$username','$password',$active)");
	} else {
		echo("<script>alert('Insertion Failed, This username already exists');</script>");
	}

	echo '<script>window.location.href= "?page=users"</script>';
}
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						Create User
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" onsubmit="disableBtn();" method="post">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="name">Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="name" id="name" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="username">Username</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="username" id="username" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="password">Password</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="password" id="password" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="active">Active</label>
								<div class="col-sm-10">
									<input type="checkbox" id="active" name="active">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="typeid">Type</label>
								<div class="col-sm-10">
									<select id="typeid" name="typeid" class="form-control">
										<?php
										$result=SendQuery ("select id, name from usertype");
										while($row=mysqli_fetch_array($result))
										{
											$selected="";
											if($row['id']==$typeid)
												$selected="selected";

											echo '<option value="'.$row['id'].'" '.$selected.'>'.$row['name'].'</option>';
										}
										?>
									</select>
								</div>
							</div>
							<button class="btn btn-success pull-right" id="addBtn" type="submit" name="submit" value="submit">Add User</button>
						</form>
					</div>
				</section>
			</div>
		</div>
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Users
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Name</th>
										<th>Username</th>
										<th>Type</th>
										<th>Active</th>
										<th class="sorting_disabled" style="width:53px;">Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
									$result=SendQuery ("select users.id 'userid', users.name 'adminname', users.username 'username', users.password 'password', users.active 'activeuser', usertype.name 'typename' from users, usertype where users.typeid=usertype.id order by users.id");
									while($row=mysqli_fetch_array($result))
									{
										$id=$row['userid'];
										$name=htmlspecialchars_decode($row['adminname']);
										$username=htmlspecialchars_decode($row['username']);
										$password=$row['password'];
										$typename=$row['typename'];
										$activeuser=$row['activeuser'];

										if($activeuser==1)
											$checkedactive='checked';
										else
											$checkedactive='';

										echo '<tr id="tr'.$id.'">
										<td>'.$id.'</td>
										<td>'.$name.'</td>
										<td>'.$username.'</td>
										<td>'.$typename.'</td>
										<td><span class="hide">'.$activeuser.'</span><input type="checkbox" onclick="activateITEM(\''.$foldername.'users_activate.php\',\''.$id.'\',this.checked)" '.$checkedactive.' ></td>

										<td class="operations">
										<button type="button" class="btn btn-danger fa fa-times" name="delete" onclick="deleteITEM(\''.$foldername.'users_delete.php\',\''.$id.'\')"></button>
										<a href="?page=users&subpage=edit&id='.$id.'" class="btn btn-info"><i class="fa fa-pencil"></i></a>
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
	
	$("#typeid").editableSelect();
</script>					