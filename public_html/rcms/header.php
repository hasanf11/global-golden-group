<style>
.log-out {
	margin:6px 3px;
}
</style>
<?php
if ( $mUserTypeId == 99 )
{
	$strusertype = "Super";
}
else
	$strusertype = $mUserType;
?>
<header class="header white-bg">
	<div class="sidebar-toggle-box">
		<a href="javascript:;" class="fa fa-bars tooltips" data-placement="right" data-original-title="Toggle Navigation"></a>
	</div>
	<a href="?page=home" class="logo"><span>RCMS</span></a> <span class="version">( v18.01.25 )</span>
	<div class="top-nav ">
		<div class="pull-right btn btn-info log-out"><?PHP echo $mUserName." / ".$strusertype; ?></div>
		<button class="pull-right btn btn-danger log-out" id="logOut">Log Out</button>
	</div>
</header>