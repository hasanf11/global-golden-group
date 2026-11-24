<?php
	include_once('connect.php');
	$foldername='sections/';
	$TableName = 'datacategory';
	
	$isTrash = @$_GET['trash'] == 1;
	if (! $isTrash)
	{
		$q = "select count(Id) c from `$TableName` where `Trash` = '1'";
		$res = SendQuery ( $q);
		$row = mysqli_fetch_assoc($res);
		if ($row['c'] > 0) $TrashCounts = " ({$row['c']})";
	}
	
	if(isset($_GET['trash']))
	$trash=1;
	else
	$trash=0;
?>
<style>
	.btns-holder
	{
	display: flex;
	}
	.btns-holder div
	{
	padding: 2px 5px;
	}
</style>
<section id="main-content">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						View Sections
					</header>
					<div class="panel-body">
						<div class="adv-table">
							<div>
								<?php if ($isTrash) { ?>
									<a href="?page=sections&subpage=view"><button type="button" class="btn btn-info"><i class="fa fa-arrow-left"></i> back</button></a>
									<button type="button" class="btn btn-danger" onclick="ClearTrash()"><i class="fa fa-trash"></i> clear trash</button>
									<?php } else { ?>
									<a href="?page=sections&subpage=new"><button type="button" class="btn btn-primary"><i class="fa fa-plus"></i> New Section</button></a>
									<a href="?page=sections&subpage=view&trash=1"><button type="button" class="btn btn-danger"><i class="fa fa-trash"></i> Trash<?php echo  @$TrashCounts; ?></button></a>
								<?php } ?>
							</div>
							<table class="display table table-bordered table-striped" id="dynamic-table">
								<thead>
									<tr>
										<th>ID</th>
										<th>Name</th>
										<th>Files</th>
										<th>Media</th>
										<th>Position</th>
										<th>Special</th>
										<th class="sorting_disabled" style="max-width:100px;">Operations</th>
									</tr>
								</thead>
								<tbody>
									<?php
										if($isTrash) {
											$arrData=[];
											$arrData['id']=[];
											$arrData['name']=[];
											$res=SendQuery("select id, name from $TableName where trash='$trash'");
											while($row=Fetch($res))
											{
												$arrData['id'][]=$row['id'];
												$arrData['name'][]=$row['name'];
											}
										}
										else {
											$arrData=getSelectBoxTree1($TableName,$id=0, $lanid=0, $withoutFirst=0, $selectedId=0, $getArr=1, $orderBy=" pos desc ","","",$trash);
										}
										
										$OptionSpecial = "<option value='-1'></option>";
										$arr_Special = @getGVAR("SectionSpecial")['ids'];
										if ( is_array ($arr_Special) )
										foreach ($arr_Special as $k => $v) {
											$OptionSpecial .= "<option value='{$k}' name='{$v['name']}'>{$v['name']}</option>";
										}
										
										if(!@$arrData)
										{
											foreach($arrData['id'] as $k => $v)
											{
												$id=$v;
												$name=$arrData['name'][$k];
												
												$qpos=SendQuery("select pos from datacategory where id='$id'");
												$pos=Fetch($qpos)['pos'];
												
												echo '<tr id="tr'.$id.'">
												<td>'.$id.'</td>
												<td>'.$name.'</td>';
												
												$fileNb=0;
												$result0=SendQuery ("select id from  datatable where categoryid='$id' and active=1");
												$fileNb=mysqli_affected_rows($db);
												echo '<td><a href="?page=articles&subpage=view&sId='.$id.'" class="btn fa fa-file" style="min-width:80px; border:1px solid #aaa"> '.$fileNb.'</a></td>';
												
												$result0=SendQuery ("select id from  media_relation_cat where categoryid='$id'");
												$allother=mysqli_affected_rows($db);
												
												$special_data='';
												$res=SendQuery ("select ds.specid 'specid', gv.name 'name' 
												from `datacategory_special` ds, `general_vars` gv 
												where catid='$id' and ds.specid=gv.id");
												while($row=Fetch($res))
												{
													$sid=$row['specid'];
													$name=$row['name'];
													
													$special_data .= "<div class='secial-box' sid='$sid' rid='$id'>$name<i sid='$sid' rid='$id' class='fa fa-times special-remove' style='color:tomato'></i></div>";
													
												}
												
												echo '<td><button id="files'.$id.'" myid="'.$id.'" class="btn btn-primary form-control mediaManagerBtn" style="color:#FFF !important" type="button" id="'.$id.'" value="Media">'.$allother.'</button></td>';
												echo '<td><input type="number" id="pos" fileid="'.$id.'" id="name" style="width:50px; text-align:center; opacity: 1;" value="'.@$pos.'"/></td>';
												echo '<td>
												<div class="special-handler">
												<div class="collector collector-'.$id.'">'.$special_data.'</div>
												<div>
												<i class="fa fa-plus special-edit" rid='.$id.'></i>
												<select class="SelectSpecial hide" rid="'.$id.'">'.$OptionSpecial.'</select>
												</div>
												</div>
												</td>';
												echo '<td class="operations btns-holder">';
												if ($isTrash)
												{
													echo "<div><button type='button' class='btn btn-primary fa fa-recycle restoreFile' itemId='$id' title='Restore'></button></div>";
													echo "<div><button type='button' class='btn btn-danger fa fa-times deleteFile' trash='1' itemId='$id'></button></div>";
												}
												else
												{
													echo "<div><a href='?page=sections&subpage=new&id=$id' class='btn btn-info fa fa-pencil'></a></div>";
													echo "<div><button type='button' class='btn btn-danger fa fa-trash deleteFile' trash='0' itemId='$id'></button></div>";
												}
												echo "</td>";
												echo '</tr>';
											}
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
		// ajax: 'sections/ajax.php',
		ajax: function (data, callback, settings)
		{
			$.ajax(
			{
				url: 'sections/ajax.php?trash=<?php echo GetPost('trash'); ?>',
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
		columns: [{ data: 'id'},{ data: 'name'},{ data: 'files'},{ data: 'media'},{data: 'pos'},{data: 'special'},{data: 'operator'}],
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
	
	$(document).on("click",".deleteFile",function() {
		itemId=$(this).attr("itemId");
		trash=$(this).attr("trash");
		
		if(trash==0)
		deleteITEM('sections/sections_trash.php',''+itemId+'');
		else
		deleteITEM('sections/sections_delete.php',''+itemId+'');
	});	
	
	$(document).on("click",".deleteSelected",function() {
		itemId=$("#includefiles").val();
		trash=$(this).attr("trash");
		
		if(itemId!='')
		{
			if(trash==0)
			deleteITEM('sections/sections_trash.php',''+itemId+'');
			else if(trash==1)
			deleteITEM('sections/sections_delete.php',''+itemId+'');
		}
		else
		alert('No File Selected');
	});
	
	$(document).on("click",".restoreSelected",function() {
		itemId=$("#includefiles").val();
		
		if(itemId!='')
		{
			deleteITEM('sections/sections_restore.php',''+itemId+'');
		}
		else
		alert('No File Selected');
	});	
	
	$(document).on("click",".restoreFile",function(){
		itemId=$(this).attr("itemId");
		deleteITEM('sections/sections_restore.php',''+itemId+'');
	});	
	
	// $('#dynamic-table').dataTable( {
		// "iDisplayLength": 50,
		// "bSort": false,
		// "autoWidth": false,
		// "columns": [ null,null,null,null,null,{"width": "10px"},null ],
		// "aoColumnDefs": [
		// {"bSearchable": false, "aTargets": [-1, -2]}
		// ],
	// });
	
	$(document).on("change","#pos",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('sections/setpos.php?id='+fileid+'&value='+pos,'');
	});	
	
	/*$(document).on("change",".set_special",function(){
		fileid=$(this).attr("fileid");
		pos=$(this).val();
		loadAjaxPage('sections/setspecial.php?id='+fileid+'&value='+pos,'');
	});*/
	
	$(document).on("click",".special-edit",function(){
		var parent = $(this).parent();
		var rid = $(this).attr('rid');
		
		$(this).hide();
		var select = $(parent).children('input, select');
		
		ShowSelectOption(select, rid);
		select.show();
		select.focus();
	});
	
	$(document).on("click",".special-remove",function(){
		var r=confirm("Are you sure?");
		if(r==false) return;
		
		rid=$(this).attr("rid");
		sid=$(this).attr("sid");
		
		var parent = $(this).parent();
		$(parent).remove();
		
		SendSpecialValue(rid, sid, 'del');
	});
	
	function SendSpecialValue(rid, sid, type) {
		loadAjaxPage('sections/setspecial.php?rid='+rid+'&sid='+sid+'&type='+type);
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
	
	$(document).on('click','.mediaManagerBtn' , function()
	{
		id=$(this).attr('myid');
		popUpWindow('<?php echo $website; ?>?page=media_manager&subpage=files&getdata=3&dataid=0&shadow=1&categoryid='+id, '', '');
	});
	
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
			$.ajax({url:'sections/setspecial.php?rid='+nrid+'&name='+name+"&type=add"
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
	
	function ClearTrash() {
		$.ajax({
			url:'sections/section_trash_clear.php',
			cache: false,
			method: 'post',
			complete:function() {
				window.location.reload()
			}
		});
	}
</script> 

