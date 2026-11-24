<?php include_once("session.php"); ?>
<style>
.toggle-margin {
	margin:0 !important;
}
</style>
<aside>
	<div id="sidebar" class="nav-collapse">
		<ul class="sidebar-menu" id="nav-accordion">
			<li>
				<a href="?page=home">
					<i class="fa fa-home"></i>
					<span>Home</span>
				</a>
			</li>
			<?php
			if(@$mUserTypeId!='' and @$mUserTypeId!=0 and @$mUserTypeId!=2)
			{
				echo '<li>
				<a href="?page=users">
				<i class="fa fa-users"></i>
				<span>Users</span>
				</a>
				</li>';
			}
			?>
			<?php
			if(@$mUserTypeId!='' and @$mUserTypeId!=0 and @$mUserTypeId!=2)
			{
				echo '<li>
				<a href="?page=languages">
				<i class="fa fa-language"></i>
				<span>Languages</span>
				</a>
				</li>';
			}
			?>
			<?php
			if(@$mUserTypeId=='99')
			{
				/*echo '<li class="sub-menu">
				<a href="javascript:;">
				<i class="fa fa-sitemap"></i>
				<span>Fields</span>
				</a>
				<ul class="sub">
				<li><a href="?page=fields&subpage=new">New Field</a></li>
				<li><a href="?page=fields&subpage=view">View Fields</a></li>
				<li><a  href="?page=fields&subpage=view&trash=1">Fields Trash</a></li>
				</ul>
				</li>';*/
				echo '
				<li>
				<a href="?page=fields&subpage=view">
				<i class="fa fa-sitemap"></i>
				<span>Fields</span>
				</a>
				</li>
				';
			}
			?>
			<?php
			if(@$mUserTypeId=='99')
			{
				/*echo '<li class="sub-menu">
				<a href="javascript:;">
				<i class="fa fa-sitemap"></i>
				<span>Templates</span>
				</a>
				<ul class="sub">
				<li><a href="?page=templates&subpage=new">New Template</a></li>
				<li><a href="?page=templates&subpage=view">View Templates</a></li>
				<li><a  href="?page=templates&subpage=view&trash=1">Templates Trash</a></li>
				</ul>
				</li>';*/
				echo '
				<li>
				<a href="?page=templates&subpage=view">
				<i class="fa fa-sitemap"></i>
				<span>Templates</span>
				</a>
				</li>';
			}
			?>

			<!-- <li class="sub-menu">
				<a href="?page=sections&subpage=view">
					<i class="fa fa-sitemap"></i>
					<span>Sections</span>
				</a>
				<ul class="sub">
					<li><a href="?page=sections&subpage=new">New Section</a></li>
					<li><a href="?page=sections&subpage=view">View Sections</a></li>
					<li><a href="?page=sections&subpage=view&trash=1">Sections Trash</a></li>
				</ul>
			</li> -->
			<li>
				<a href="?page=sections&subpage=view">
					<i class="fa fa-sitemap"></i>
					<span>Sections</span>
				</a>
			</li>

			<!-- <li class="sub-menu">
				<a href="?page=articles&subpage=view" >
					<i class="fa fa-file-text-o"></i>
					<span>Articles</span>
				</a>
				<ul class="sub">
					<li><a href="?page=articles&subpage=new">New Article</a></li>
					<li><a href="?page=articles&subpage=view">View Articles</a></li>
					<li><a href="?page=articles&subpage=view&trash=1">Articles Trash</a></li>
				</ul>
			</li> -->
			<li>
				<a href="?page=articles&subpage=view" >
					<i class="fa fa-file-text-o"></i>
					<span>Articles</span>
				</a>
			</li>

			<li class="sub-menu">
				<a href="javascript:;" >
					<i class="fa fa-picture-o"></i>
					<span>Media Manager</span>
				</a>
				<ul class="sub">
					<li><a href="?page=media_manager&subpage=files">Files Manager</a></li>
					<li><a href="?page=media_manager&subpage=folders">Folders Manager</a></li>
					<li><a href="?page=media_manager&subpage=files&trash=1">Trash</a></li>
				</ul>
			</li>
			<li style="display:none">
				<a href="?page=tags">
					<i class="fa fa-tags"></i>
					<span>Tags</span>
				</a>
			</li>
			<li class="sub-menu" style="display:none">
				<a href="javascript:;" >
					<i class="fa fa-hashtag"></i>
					<span>Short Codes</span>
				</a>
				<ul class="sub">
					<li><a href="?page=shortcode_123-system">123 System</a></li>
					<li><a href="?page=shortcode_accordion-system">Accordion System</a></li>
				</ul>
			</li>
			<li class="sub-menu" style="display:none">
				<a href="javascript:;" >
					<i class="fa fa-envelope"></i>
					<span>Newsletters</span>
				</a>
				<ul class="sub">
					<li><a href="?page=newsletter&subpage=groups">User Groups</a></li>
					<li><a href="?page=newsletter&subpage=users">Users</a></li>
				</ul>
			</li>
			<li>
				<a href="?page=vtranslation">
					<i class="fa fa-retweet"></i>
					<span>Translation Variables</span>
				</a>
			</li>
			<?php
			if(@$mUserTypeId=='1' or @$mUserTypeId==99)
			{
				echo '<li>
				<a href="?page=gvariables">
				<i class="fa fa-th"></i>
				<span>Global Variables</span>
				</a>
				</li>';
			}
			?>
			<li>
				<a href="http://www.barmajagroup.com" target="_blank" style="color: #58c9f3;">
					<i class="fa fa-copyright" aria-hidden="true"></i>
					<span>Barmaja Group</span>
				</a>
			</li>
		</ul>
	</div>
</aside>
<script>
	$('.sidebar-toggle-box').click(function(){
		menu=$(".sidebar-menu");
		side=$("#sidebar");
		main=$("#main-content");
		if(menu.css('display')=='none')
		{
			main.removeClass('toggle-margin');
			menu.css('display','block');
			side.css('display','block');
		}
		else
		{
			main.addClass('toggle-margin');
			menu.css('display','none');
			side.css('display','none');
		}
	})
</script>																	