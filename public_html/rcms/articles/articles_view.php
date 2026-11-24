<?php
	include_once('connect.php');
	
	$foldername='articles/';
	$TableName='datatable';
	
	$isTrash = @$_GET['trash'] == 1;
	if (! $isTrash) {
		$q = "select count(Id) c from `$TableName` where `trash` = '1'";
		$res = SendQuery ( $q);
		$row = mysqli_fetch_assoc($res);
		if ($row['c'] > 0) $TrashCount = " ({$row['c']})";
	}
	
	$trash = (isset($_GET['trash']) ? 1 : 0 );
	
	$ShowColumnIds = '0';
	$sid = @$_GET['sId'];
	/* $q = "select * from `datacategory` where `id` = '$sid' ";
		$res = SendQuery ( $q);
		if ( mysqli_affected_rows($db) > 0 )
		{
		$row = mysqli_fetch_assoc($res);
		$ShowColumnIds = $row['fields'];
	} */
	
	$ColumnTitle = "";
	$ShowColumnArr = [];
	$q = "select * from `system_fields` where `ShowColumn` = '1' and `id` in ($ShowColumnIds) ";
	$res = SendQuery ( $q);
	while ( $row = mysqli_fetch_assoc($res) ) {
		$ShowColumnArr[$row['Id']] = $row;
		$ColumnTitle .= "<th>{$row['Name']}</th>";
	}
	
?>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						<?php 
							switch ($sId) {
								case '38':{	
									$PageVar = 'Ad';
									break;
								}
								
								default:{
									$PageVar = 'Article';
									break;
								}
							}
							
							echo 'View '.$PageVar.'s';
						?>
						
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div class="flex">
								<div>
									<input type="hidden" id="includefiles" name="includefiles">
									
									<?php if ($isTrash) { ?>
										<a href="?page=articles&subpage=view&sId=<?php echo $sId; ?>">
											<button type="button" class="btn btn-info"> <i class="fa fa-arrow-left"></i> back</button>
										</a>
										<?php } else { ?>
										<a href="?page=articles&subpage=new&sId=<?php echo $sId; ?>">
											<button type="button" class="btn btn-primary"><i class="fa fa-plus"></i>
												
												<?php echo 'New '.$PageVar; ?>
											</button>
										</a>
										<a href="?page=articles&subpage=view&trash=1&sId=<?php echo $sId; ?>">
											<button type="button" class="btn btn-danger"><i class="fa fa-trash"></i> Trash<?php echo  @$TrashCount; ?></button>
										</a>
									<?php } ?>
									
									<?php
										if(@$mUserTypeId!='' and @$mUserTypeId!=0)
										{
											echo '<button type="button" class="btn btn-danger deleteSelected" trash="'.$trash.'" style="display:inline"><i class="fa fa-trash"></i> Delete Selected</button>';
										}
										if($trash==1)
										echo '<button type="button" class="btn btn-primary restoreSelected" style="display:inline"><i class="fa fa-recycle"></i> Restore Selected</button>';
									?>
								</div>
								<?php 
									if ($sid != 38) { ?>
									<?php
										$to_date = GetPost('to_date');
										$from_date = GetPost('from_date');
										if($to_date<$from_date)
										{
											$temp=$to_date;
											$to_date=$from_date;
											$from_date=$temp;
										}
									?>
									<form method="post" autocomplete=off>
										<label>From:</label>
										<input class="default-date-picker" type="date" placeholder="yyyy-mm-dd" name="from_date" value="<?php echo $from_date;?>">
										<label>To:</label>
										<input class="default-date-picker" type="date" placeholder="yyyy-mm-dd" name="to_date" value="<?php echo $to_date;?>">
										<input type="submit" value="Filter">
									</form>
								<?php } ?>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr class="tr_dynamicTable">
										<th><input type="checkbox" id="selectall" title="Select All"></th>
										<th>ID</th>
										<th>Name</th>
										<th>Section</th>
										<th>Media</th>
										<?php echo $ColumnTitle; ?>
										<th>Position</th>
										<th>Date</th>
										<th>Special</th>
										<?php
											if($trash==0) echo '<th>Publish</th>';
										?>
										<th class="sorting_disabled" style="width:53px;">Operations</th>
									</tr>
								</thead>
							</table>
						</div>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>	

<script>
	
	var kkk = $('#dynamic-table').DataTable(
	{
		"aoColumnDefs": [{"bSortable":false,"aTargets":[-1], "width": "200px"},{"bSearchable":false,"aTargets":[-1]}],
		"iDisplayLength": 10,
		responsive: true,
		"aaSorting": [[ 1, "desc" ]],
		"autoWidth":false,
		dom: 'Bfrtip',
		// ajax: 'articles/ajax.php?sId='+'<?php echo GetPost('sId'); ?>',
		ajax: function (data, callback, settings)
		{
			$.ajax(
			{
				url: 'articles/ajax.php?sId='+'<?php echo GetPost('sId'); ?>&trash=<?php echo GetPost('trash'); ?>',
				data: data,
				type: "post",
				dataType: "json"
			})
			.done(function(r)
			{
				callback(r);
				refrech_Select();
			})
		},
		bServerSide: true,
		bProcessing: true,
		language: { search: "", searchPlaceholder: "ابحث هنا" },
		columns: [{ data: 'check'},{ data: 'id'},{ data: 'name'},{ data: 'categoryName'},{ data: 'media'},{data: 'Position'},{data: 'date'},{data: 'Special'}, <?php if($trash==0) echo "{data: 'publish'},"; ?> {data: 'operator'}],
		buttons: 
		[
		'csvHtml5',
		{
			extend: 'print',
			//text: 'Print current page',
			autoPrint: true,
			exportOptions: {
				columns: ':visible',
			},
			customize: function (win) {
				var header = $("<div><img src='<?php echo @$mWebLink; ?>img/header.jpg' width='100%'></div>").css('text-align','center');
				var footer = $("<div style='display:none'>footer</div>").css('text-align','center');
				
				$(win.document.body).find('table').addClass('display').css('font-size', '12px');
				$(win.document.body).find('table td').css('padding', '5px');
				$(win.document.body).find('table th').css('padding', '5px');
				$(win.document.body).find('tr:nth-child(odd) td').each(function(index){
					$(this).css('background-color','#eee');
				});
				$(win.document.body).find('h1').replaceWith(header);
				$(win.document.body).find('table').after(footer);
			}
		}
        ]
	});
	
	$(document).on("change",".pos",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('articles/setpos.php?id='+fileid+'&value='+pos,'');
	});	
	
	function tospecial(dataid,checkid,svalue) {
		if(svalue==true)
		svalue=1;
		else
		svalue=0;
		
		loadAjaxPage('articles/tospecial.php?dataid='+dataid+'&checkid='+checkid+'&value='+svalue,'');
	}
	
	$(document).on('click','.mediaManagerBtn' , function() {
		id=$(this).attr('myid');
		popUpWindow('<?php echo $website; ?>?page=media_manager&subpage=files&getdata=2&dataid='+id+'&sId=<?php echo $sId; ?>&shadow=1', '', '');
	});
	
	$(document).on("click",".deleteFile",function() {
		itemId=$(this).attr("itemId");
		trash=$(this).attr("trash");
		
		if(trash==0)
		deleteITEM('articles/articles_trash.php',''+itemId+'');
		else
		deleteITEM('articles/articles_delete.php',''+itemId+'');
	});	
	
	$(document).on("click",".deleteSelected",function() {
		itemId=$("#includefiles").val();
		trash=$(this).attr("trash");
		
		if(itemId!='')
		{
			if(trash==0)
			deleteITEM('articles/articles_trash.php',''+itemId+'');
			else if(trash==1)
			deleteITEM('articles/articles_delete.php',''+itemId+'');
		}
		else
		alert('No File Selected');
	});
	
	$(document).on("click",".restoreSelected",function() {
		itemId=$("#includefiles").val();
		
		if(itemId!='')
		{
			deleteITEM('articles/articles_restore.php',''+itemId+'');
		}
		else
		alert('No File Selected');
	});	
	
	$(document).on("click",".restoreFile",function(){
		itemId=$(this).attr("itemId");
		deleteITEM('articles/articles_restore.php',''+itemId+'');
	});	
	
	var arr_checked=new Array();
	
	$(document).on("click",".check",function() {
		id=$(this).attr('id');
		ischeck=$(this).prop('checked');
		
		if(ischeck==true)
		{
			a=arr_checked.indexOf(id);
			if(a<0)
			arr_checked.push(id);
		}
		else
		{
			a=arr_checked.indexOf(id)
			if(a>=0)
			arr_checked.splice(a, 1);
		}
		$('#includefiles').val(arr_checked.join(','));	
	});
	
	$(document).on("click","#selectall",function() {
		var ischeck=$(this).prop('checked');
		
		if(ischeck==true)
		ischeck=false;
		else
		ischeck=true;
		
		$(".check").prop('checked', ischeck);
		$(".check").each(function() 
		{
			id=$(this).attr('id');
			$(this).click();
		});
	});
	
	/*$(document).on("change",".set_special",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('articles/setspecial.php?id='+fileid+'&value='+pos,'');
	});*/
	
	$(document).on("click",".special-edit",function(){
		var parent = $(this).parent();
		var rid = $(this).attr('rid');
		
		$(this).hide();
		var select = $(parent).children('select, input');
		
		ShowSelectOption(select, rid);
		select.show();
		select.focus();
	});
	
	$(document).on("click",".special-remove",function() {
		var r=confirm("Are you sure?");
		if(r==false) return;
		
		rid=$(this).attr("rid");
		sid=$(this).attr("sid");
		
		var parent = $(this).parent();
		$(parent).remove();
		
		SendSpecialValue(rid, sid, 'del');
	});
	
	function SendSpecialValue(rid, sid, type) {
		loadAjaxPage('articles/setspecial.php?rid='+rid+'&sid='+sid+'&type='+type);
	}
	
	function ShowSelectOption(xSelect, xId) {
		var arr = {};
		var collector = $(".collector-"+xId);
		collector.children("div").each(function (i, e){
			arr[$(e).attr("sid")] = 1;
		});
		
		xSelect.children("option").each(function (i, e){
			var k = $(e).val();
			if ( arr[k] == 1 ) $(e).hide(); else $(e).show();
		});
	}
	
	$(document).on("blur",".SelectSpecial",function() {
		var parent = $(this).parent();
		
		$(this).hide();
		$(parent).children('i').show();
	});
	
	function refrech_Select()
	{
		$(".SelectSpecial").editableSelect({append:true})
		.on('select.editable-select', function (e, li, that)
		{
			var rid = $(this).attr("rid");
			var sid = li.val();
			var name = li.text();
			
			var select = $('input[rid='+rid+']');
			var parent = select.parent();
			var pparent = select.parent().parent();
			
			select.hide();
			$(parent).children('i').show();
			if ( sid == -1 ) return false;
			
			pparent.children('.collector').append("<div class='secial-box' sid='"+sid+"' rid='"+rid+"'>"+name+"<i sid='"+sid+"' rid='"+rid+"' class='fa fa-times special-remove' style='color:tomato'></i></div>");
			
			SendSpecialValue(rid, sid,'add');
		})
		.on('append.editable-select', function (e, li, that)
		{
			var name = li.text();
			var nrid = li.parent().siblings('.SelectSpecial').attr("rid");
			$.ajax({url:'articles/setspecial.php?rid='+nrid+'&name='+name+"&type=add"
				,cache:false
				,error: function()
				{
				}
				,success:function(result)
				{
					if(result!='')
					{
						that.add(name, 0, {0:{"name": "value", "value": result}} );
						
						var nnli = that.$list.find("li[value="+result+"]");
						that.select( $(nnli[0]) );
					}
				}
				,complete:function()
				{
				}
			});
		});
	}
</script>