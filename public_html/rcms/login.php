<?php include_once('connect.php'); ?>
<style>
	.alert {
	color:#f00;
	font-size:14px;
	display:none;
	}
</style>
<body class="login-body">
	<div class="container">
		<form class="form-signin" onsubmit="logIn(); return false;">
			<h2 class="form-signin-heading">sign in now</h2>
			<div class="login-wrap">
				<div class="alert" id="wrongLog"></div>
				<input type="text" class="form-control" placeholder="User ID" name="username" id="username" autofocus>
				<input type="password" class="form-control" placeholder="Password" password="password" id="password">
				<button class="btn btn-lg btn-login btn-block" type="submit" name="submit" id="logBtn">Sign in</button>
			</div>
		</form>
	</div>
	<!-- js placed at the end of the document so the pages faster -->
	<script src="js/jquery.js"></script>
	<script src="js/bootstrap.min.js"></script>
	
	<script>
		function logIn() {
			username=$('#username').val();
			password=$('#password').val();
			logBtn=$('#logBtn');
			logBtnHtml=logBtn.html();
			wrongAlert=$('#wrongLog');
			wrongAlert.slideUp('fast');
			
			$.ajax({url:'ajax.php'
				,data:{"ajaxType":'logIn', "username":username, "password":password}
				,type:'POST'
				,cashe:false
				,dataType:'json'
				, error: function()
				{
					alert("An error has occured");
					logBtn.html(logBtnHtml);
					logBtn.removeAttr('disabled');
				}
				, beforeSend:function()
				{
					logBtn.html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw"></i>');
					logBtn.attr('disabled','disabled');
				}
				, success:function(result)
				{
					if(result['result']==1)
					{
						location.reload();
					}
					else if(result['result']==0)
					{
						wrongAlert.html('Wrong Username and/or Password!');
						wrongAlert.slideDown('fast');
						logBtn.html(logBtnHtml);
						logBtn.removeAttr('disabled');
					}
				}
				, complete:function(result)
				{
					
				}
			});	
		}
	</script>
</body>
