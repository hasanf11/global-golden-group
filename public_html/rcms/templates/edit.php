<?php include_once('connect.php'); ?>

<!-- Multi Select -->
<script src="assets/multiselect/multi-select.js"></script>
<script src="assets/multiselect/quicksearch.js"></script>
<link href="assets/multiselect/multi-select.css" rel="stylesheet"/>
<link href="assets/multiselect/multi-select.dev.css" rel="stylesheet"/>
<link href="assets/multiselect/style.css" rel="stylesheet"/>

<style>
.noselect
{
	user-select: none;
}

.field
{
	outline: 0;
	border: 1px solid #e2e2e4;
	border-radius: 4px;
	color: #777;
	font-size: 14px;
	padding: 6px 12px;
}

section .head
{
	padding: 10px 15px;
	border-bottom: 1px solid #eff2f7;
	font-size: 18px;
	color: #797979;
	display: flex;
	justify-content: space-between;
	align-items: center;
}
</style>

<?php

$arrFields = [];
$q = "select * from `system_fields`";
$res=SendQuery ( $q);
while( $row=mysqli_fetch_assoc($res) ) {
	$fid = $row['Id'];
	$name = $row['ColumnName'];
	$arrFields[$fid] = $name;
}

$Id			= (int)@$_REQUEST['id'];
$submit		= @$_REQUEST['submit'];
$name		= @$_REQUEST['name'];
$design		= @$_REQUEST['design'];
$fields		= @$_REQUEST['fields'];

if ($submit == "submit") {
	if($Id == 0) {
		// Insert new row
		if ( $name == "" ) {
			echo "<script>alert('the name you are is alredy use in other template!\\nplease select another name.')</script>";
		} else {
			$q = "select * from `system_template` where `Name` = '$name' and `Id` != '$Id' ";
			$res=SendQuery ( $q);

			if ( RowsCount($res)==0 ) {
				$q = "insert `system_template` (`Name`) values ('$name')";
				$res = SendQuery ( $q);
				$Id = mysqli_insert_id ($db);
				$subpage='edit';
			} else {
				echo "<script>alert('the name you are is alredy use in other template!\\nplease select another name.')</script>";
			}
		}
	}
	if ($Id > 0) {
		// Update row by Id
		SendQuery("delete from `system_template_fields` where `tempid`='$Id'");
		if ( is_array($fields) ) {
			foreach ($fields as $v) {
				SendQuery("insert into system_template_fields (`fieldid`, `tempid`) values ('$v', '$Id')");
			}
		}

		$q = "update `system_template` 
		set `Design` = '$design', `Name`='$name'
		where `Id` =  '$Id'
		";
		$res = SendQuery ( $q);
	}

	if (isset ($_REQUEST['saveClose']) ) { 
		echo '<script>window.location.href="?page=templates&subpage=view"</script>';
	}

	$name		= '';
	$design		= '';
	$fields		= '';
	$nFieldsId	= '';
}
else {
	if ($Id > 0) {
		$q = "select * from `system_template` where `Id` = '$Id' ";
		$res = SendQuery ( $q);
		$row = mysqli_fetch_assoc($res);

		$name = @$row['Name'];
		$design = @$row['Design'];
		$fields=array();
		echo $Id;
		$res=SendQuery("select `fieldid` 
			from `system_template_fields`
			where `tempid`='$Id'");
		while ($row=Fetch($res)) {
			$fields[]=$row['fieldid'];
		}
	}
}
?>
<section id="main-content" class="newSectionPage">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						<?php echo ($subpage == "new" ? "Create" : "Edit"); ?> Template
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" method="post">
							<input name="id" type="hidden" value="<?php echo $Id; ?>">
							<div class="form-group">
								<label class="col-sm-2 control-label">Template Name</label>
								<div class="col-sm-10">
									<input class="form-control default-date-picker" name="name" size="16" type="text" value="<?php echo $name; ?>" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label">Template Link</label>
								<div class="col-sm-10">
									<input class="form-control default-date-picker" name="design" size="16" type="text" value="<?php echo $design; ?>">
								</div>
							</div>
							<div class="form-group">
								<div class="head">
									Template Fields
								</div>
								<div class="body">
									<div class="item-holder">
										<div class="noselect multiselect-holder">
											<select class="field multi-select" id="fields-select" name="fields[]" multiple>
												<?php
												if(is_array($fields))
												{

													foreach($fields as $k=>$v)
													{
														$result=SendQuery ( "select Name from system_fields where Id='$v'");
														if(mysqli_affected_rows($db)>0)
														{
															$name=Fetch($result)['Name'];

															echo '<option value="'.$v.'" selected>'.$name.'</option>';
														}
													}
												}

												$nFieldsId = "";
												if (count($fields)>0 and @$fields[0] != "") {
													$nFieldsId = " and Id not in (".implode(",", $fields).") ";
												}

												$res=SendQuery ( "select *
													from `system_fields` 
													where `Active`='1' and `Trash`='0' $nFieldsId
													order by `Name`");
												while($row=Fetch($res)) {
													$id=$row['Id'];
													$name=$row['Name'];
													echo '<option value="'.$id.'">'.$name.'</option>';
												}
												?>
											</select>
										</div>
									</div>
								</div>
							</div>
							
							<input type=hidden name=submit value=submit>
							<?php
							if ($subpage == "new")
							{
								echo '
								<div class="pull-right">
								<button class="btn btn-info" type="submit" name="saveNew" value="submit">Create & New</button>
								<button class="btn btn-success" type="submit" name="saveClose" value="submit">Create & Close</button>
								<a href="?page=templates&subpage=view" class="btn bnt-margin btn-danger ">Cancel</a>
								</div>';
							}
							else
							{
								echo '
								<div class="pull-right">
								<button class="btn btn-success" type="submit" name="saveClose" value="submit">Update</button>
								<a href="?page=templates&subpage=view" class="btn bnt-margin btn-danger ">Cancel</a>
								</div>';
							}
							?>
						</form>
					</div>
				</section>
			</div>
		</div>
	</section>
</section>

<script>
	$(document).ready(function(){
		$('.add-field-target').change();
	});
	
	$(document).on('click','.add-field',function(){
		var item='<div class="item-holder"><input type="hidden" name="trash[]" value="0"/><input type="number" class="field pos" name="pos[]" value="0"/><select class="field" name="fieldid[]" required><option value=""></option><?php 
		$result=SendQuery ( "select id, name 
		from system_fields
		where active=1 and trash=0");
		while($row=mysqli_fetch_assoc($result))
		{
			$id=$row['id'];
			$name=$row['name'];
			echo '<option value="'.$id.'">'.$name.'</option>';
		}
		?></select><button class="red remove-field" type="button"><i class="fa fa-minus"></i></button></div>';
		$('.add-field-target').prepend(item);
	});
	
	$(document).on('change','.add-field-target select',function(){
		var value=$(this).val();
		var oldvalue=$(this).attr('oldvalue');
		$('.add-field-target select option[value="'+oldvalue+'"]').css('display','initial');
		$('.add-field-target select option[value="'+value+'"]').css('display','none');
		$(this).attr('oldvalue',$(this).val());
	});
	
	$(document).on('click','.remove-field',function(){
		r=confirm("Are you sure?");
		if(r==true)
		{
			item=$(this).parents('.item-holder');
			item.remove();
		}
	});
</script>

<script>
	$('.multi-select').multiSelect({
		selectableHeader: "<input type='text' class='search-input field' autocomplete='off' placeholder='search'>",
		selectionHeader: "<input type='text' class='search-input field' autocomplete='off' placeholder='search'>",
		afterInit: function(ms){
			var that = this,
			$selectableSearch = that.$selectableUl.prev(),
			$selectionSearch = that.$selectionUl.prev(),
			selectableSearchString = '#'+that.$container.attr('id')+' .ms-elem-selectable:not(.ms-selected)',
			selectionSearchString = '#'+that.$container.attr('id')+' .ms-elem-selection.ms-selected';
			
			that.qs1 = $selectableSearch.quicksearch(selectableSearchString)
			.on('keydown', function(e){
				if (e.which === 40){
					that.$selectableUl.focus();
					return false;
				}
			});
			
			that.qs2 = $selectionSearch.quicksearch(selectionSearchString)
			.on('keydown', function(e){
				if (e.which == 40){
					that.$selectionUl.focus();
					return false;
				}
			});
		},
		afterSelect: function(){
			this.qs1.cache();
			this.qs2.cache();
		},
		afterDeselect: function(){
			this.qs1.cache();
			this.qs2.cache();
		}
	});
	
	$('.ms-selection .ms-list').sortable({
		start: function( event, ui ) {
			startindex=ui.item.index();
			option=$('#fields-select option').eq(startindex);
		},
		update: function( event, ui ) {
			endindex=ui.item.index();
			option.remove();
			if($('#fields-select option').eq(endindex).length==0)
			{
				$('#fields-select').append(option);
			}
			else
			{
				option.insertBefore($('#fields-select option').eq(endindex));
			}
		}
	});	
</script>