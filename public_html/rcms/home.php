<?php
if(isset($_REQUEST['getdata']))
	$getdata=$_REQUEST['getdata'];
else
	$getdata=0;
?>
<?php
$arrGET=@$_GET;
$extraURL='';
if(count($arrGET)>2)
{
	$extraURL0=array();
	$i=0;
	foreach($arrGET as $k => $v)
	{
		if($i>1)
			$extraURL0[]=$k.'='.$v;

		$i++;
	}

	$extraURL='&'.implode('&',$extraURL0);
}

$sId='';
if(isset($_GET['sId']))
	$sId=$_GET['sId'];

$shadow='';
if(isset($_GET['shadow']))
{
	$shadow='&shadow=1';
	echo '<style>
		#main-content {
	margin-left:0;
}
.header {
	display:none;
}
aside {
	display:none;
}
.wrapper {
	margin-top:0;
}
</style>';
}
?>
<body>	
	<section id="container">
		<?php 

		if (! isset($_GET['test']))
		{
			include('header.php'); 
			include('aside.php'); 
		}

		if($page=='users') {
			if($subpage=='edit') {
				include('users/users_edit.php');
			} 
			else {
				include('users/users.php');
			}
		}
		elseif($page=='languages')
		{
			if($subpage=='edit')
				include('languages/languages_edit.php');
			else
				include('languages/languages.php');
		}
		elseif($page=='fields')
		{
			if($subpage=='new' or $subpage=='edit')
				include('fields/edit.php');
			else
				include('fields/view.php');
		}
		elseif($page=='templates')
		{
			if($subpage=='new' or $subpage=='edit')
				include('templates/edit.php');
			else
				include('templates/view.php');
		}
		elseif($page=='sections')
		{
			if($subpage=='new')
				include('sections/sections_new.php');
			elseif($subpage=='view')
				include('sections/sections_view.php');
			elseif($subpage=='edit')
				include('sections/sections_edit.php');
		}
		elseif($page=='articles')
		{
			if($subpage=='new' or $subpage=='edit')
				include('articles/articles_edit.php');
			elseif($subpage=='view')
				include('articles/articles_view.php');

		}
		elseif($page=='media_manager')
		{
			if($subpage=='files')
				include('media_manager/files_manager.php');
			elseif($subpage=='folders')
				include('media_manager/folders_manager.php');
			elseif($subpage=='editfolder')
				include('media_manager/folders_manager_edit.php');
			elseif($subpage=='upload')
				include('media_manager/files_upload.php');
			elseif($subpage=='edit')
				include('media_manager/files_edit.php');
			elseif($subpage=='trash')
				include('media_manager/files_upload.php');
		}
		elseif($page=='tags')
		{
			if($subpage=='edit')
				include('tags/tags_edit.php');
			else
				include('tags/tags.php');
		}
		elseif($page=='wikiwords')
		{
			if($subpage=='edit')
				include('gvariables/gvariables_edit.php');
			else
				include('gvariables/gvariables.php');
		}
		elseif($page=='gvariables')
		{
			if($subpage=='edit')
				include('gvariables/gvariables_edit.php');
			else
				include('gvariables/gvariables.php');
		}
		elseif($page=='vtranslation')
		{
			if($subpage=='edit')
				include('vtranslation/vtranslation_edit.php');
			else
				include('vtranslation/vtranslation.php');
		}
		elseif($page=='newsletter')
		{
			if($subpage=='groups')
				include('newsletter/groups.php');

			else if($subpage=='group_edit')
				include('newsletter/group_edit.php');

			else if($subpage=='users')
				include('newsletter/users.php');

			else if($subpage=='user_edit')
				include('newsletter/user_edit.php');
		}
		else
			include('main.php');

			//include('footer.php');
		?>
	</section>
	<?php 
	if($subpage!='')
		$subpage0='&subpage='.$subpage; 

	if(@$_GET['trash']!='')
		$trash0='&trash='.$_GET['trash']; 
	?>
	<script>
		$(document).ready(function()
		{
			var $sid = '<?php echo @$sId; ?>';
			if ($sid > 0) {
				currentLink=$('a[sid="'+$sid+'"]');

				if (currentLink.length == 0) {	
					currentPage="?page=<?php echo $page.@$subpage0.@$trash0; ?>";
					currentLink=$('a[href="'+currentPage+'"]');
				}
				
				currentLink.parents('.dcjq-parent-li').find('.dcjq-parent').addClass('active');
				currentLink.parents('.dcjq-parent-li').find('.sub').slideDown('fast');
				currentLink.parent().addClass('active');
				currentLink.addClass('active');
			}
		});

		$('.load').click(function()
		{
			$(this).removeClass('fa-times').html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw"></i>');
		});


		$('#logOut').click(function()
		{
			logBtn=$(this);
			logBtnHtml=logBtn.html();
			$.ajax({url:'ajax.php'
				,data:{"ajaxType":'logOut'}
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
						window.location=".";
					}
					else
					{
						logBtn.html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw"></i>');
						logBtn.attr('disabled','disabled');
					}
				}
				, complete:function(result)
				{

				}
			});
		});

		$(document).on('click','.off',function()
		{
			alert("Cannot Delete. Item has Children");
		})

	</script>
</body>