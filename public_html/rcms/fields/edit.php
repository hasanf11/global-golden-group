<?php
	include_once('connect.php');
	$TableName = "datatable";
	// tabledata1 Columns
	$arrField = ["id", "categoryid", "pos", "viewnb", "date", "userid", "active", "trash"];
	
	$Id			= (int)@$_REQUEST['id'];
	$type		= (int)@$_REQUEST['type'];
	$property	= (int)@$_REQUEST['property'];
	$option		= (int)@$_REQUEST['option'];
	$optioncat	= (int)@$_REQUEST['optioncat'];
	$multilang	= (int)@$_REQUEST['multilang'];
	$active		= (int)@$_REQUEST['active'];
	$isClass	= (int)@$_REQUEST['isClass'];
	$submit		= @$_REQUEST['submit'];
	$name		= @$_REQUEST['name'];
	$column		= @$_REQUEST['column'];
	$class		= @$_REQUEST['class'];
	$value		= @$_REQUEST['value'];
	$parameter	= @$_REQUEST['parameter'];
	
	$column		= strtolower($column);
	
	if ($submit == "submit") {
		$err = 0;
		if ( $name == "" ) {
			$err = 1;
			echo "<script>alert('please fill field name!');</script>";
		}
		if ( in_array( strtolower($name) , $arrField) ) {
			$err = 1;
			echo "<script>alert('can\'t modify original columns.\\n please use another name!');</script>";
		}
		
		$q = "select * from `system_fields` where `ColumnName` like '$column' ";
		$res = SendQuery ( $q);
		if ( mysqli_affected_rows($db) > 0 ) {
			if ( $Id == 0) {
				$err = 1;
				echo "<script>alert('Column Name Alredy exists, please use another name!');</script>";
			}
		}
		
		if ( in_array ($column, $arrField) ) {
			if ( $Id == 0)
			{
				$err = 1;
				echo "<script>alert('Column Name Alredy exists, please use another name!');</script>";
			}
		}
		
		if ($err == 0) {
			$TypeName = "text";
			$Default = "";
			switch ($type) {
				case 3:
				case 9:
				case 8:
				case 10:
				$TypeName = "int(4)";
				$Default = "default 0";
				break; 
				
				case 62:
				$TypeName = "double";
				$Default = "default 0";
				break; 
			}
			
			if($Id == 0) {
				/*	Insert new row*/
				$q = "insert `system_fields` (`Name`, `ColumnName`, `Label`) values ('$name', '$column', '$name')";
				$res = SendQuery ( $q);
				$Id = mysqli_insert_id ($db);
				
				if(ColExist($TableName, $column)<=0)
				$res = SendQuery ( "ALTER TABLE `$TableName` ADD `$column` $TypeName NULL $Default");
			}
			
			if ($Id > 0) {
				// Update row by Id
				$q = "select Name from `system_fields` where `Id` = '$Id' ";
				$res = SendQuery ( $q);
				echo $q = "
					update
						`system_fields`
					set
						`Name` = '$name',
						`Label` = '$name',
						`Type` = '$type',
						`property` = '$property',
						`Class` = '$class',
						`Option` = '$option',
						`OptionCat` = '$optioncat',
						`Value` = '$value',
						`Parameter` = '$parameter',
						`MultiLang` = '$multilang',
						`Active` = '$active',
						`isClass` = '$isClass'
					where
						`Id` =  '$Id'
				";
				$res = SendQuery ( $q);
				
				Create_fieldsFile();
				if ( $multilang == 1 and ($type == 2 or $type == 4 or $type == 5) ) Create_field_Multilang($column);
			}
			
			if (isset ($_REQUEST['saveClose']) ) {
				echo '<script>window.location.href="?page=fields&subpage=view"</script>';
			}
			
			$name		= '';
			$column		= '';
			$type		= '';
			$property	= '';
			$class		= '';
			$option		= '';
			$optioncat	= '';
			$value		= '';
			$parameter	= '';
			$multilang	= '';
			$active		= '';
			$isClass	= '';
		}
	}
	else {
		if ($Id > 0)
		{
			$q = "select * from `system_fields` where `Id` = '$Id' ";
			$res = SendQuery ( $q);
			$row = mysqli_fetch_assoc($res);
			
			$name		= htmlspecialchars($row['Name'] ,ENT_QUOTES);
			$column		= htmlspecialchars($row['ColumnName'] ,ENT_QUOTES);
			$type		= htmlspecialchars($row['Type'] ,ENT_QUOTES);
			$property	= htmlspecialchars($row['property'] ,ENT_QUOTES);
			$class		= htmlspecialchars($row['Class'] ,ENT_QUOTES);
			$option		= htmlspecialchars($row['Option'] ,ENT_QUOTES);
			$optioncat	= htmlspecialchars($row['OptionCat'] ,ENT_QUOTES);
			$value		= htmlspecialchars($row['Value'] ,ENT_QUOTES);
			$parameter	= htmlspecialchars($row['Parameter'] ,ENT_QUOTES);
			$multilang	= htmlspecialchars($row['MultiLang'] ,ENT_QUOTES);
			$active		= htmlspecialchars($row['Active'] ,ENT_QUOTES);
			$isClass	= htmlspecialchars($row['isClass'] ,ENT_QUOTES);
		}
	}
	
?>
<style>
	section .foot {
		padding: 10px 15px;
		display: flex;
		flex-direction: row-reverse;
	}
	
	button.green {
		background-color: #78cd51;
		color: #fff;
	}
	
	button {
		outline: 0;
		padding: 0;
		border: 1px solid #aaa;
		background-color: #fff;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
		padding: 7px 12px;
		border: 0;
		line-height: 20px;
		text-transform: capitalize;
	}
</style>

<section id="main-content" class="newSectionPage">
	<section class="wrapper site-min-height">
		<div class="row">
			<div class="col-lg-12">
				<section class="panel">
					<header class="panel-heading">
						<?php echo ($subpage == "new" ? "Create" : "Edit") ?> Fields
					</header>
					<div class="panel-body">
						<form class="form-horizontal tasi-form" method="post">
							<div class="form-group">
								<label class="col-sm-2 control-label" for="FieldName">Field Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="name" id="FieldName" value="<?php echo $name; ?>" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="Fieldcolumn">Column Name</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="column" id="Fieldcolumn" value="<?php echo $column; ?>" required>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="FieldType">Field Type</label>
								<div class="col-sm-10" id="sparent">
									<select name="type" id="FieldType" class="form-control"  required>
										<?php
											$arr_multilang = [2, 4, 5, 11];
											$arrType = getGVAR('fieldsTypes',0,' order by name');
											
											if(in_array($type,$arrType['id'])==false)
											$selected="selected";
											
											echo '<option value="" '.@$selected.'></option>';
											
											foreach ($arrType['name'] as $k => $v)
											{
												$selected = ($type == $arrType['id'][$k] ? "selected" : "");
												
												$isMultilang = ( in_array ($arrType['id'][$k], $arr_multilang) ? " multilang='1' " : "" );
												echo "<option value={$arrType['id'][$k]} {$selected} {$isMultilang}>{$v}</option>";
											}
										?>
									</select>
								</div>
							</div>
							<div class="form-group property-field" style="display: none">
								<label class="col-sm-2 control-label" for="FieldType">Field Property</label>
								<div class="col-sm-10 property"></div>
							</div>
							<div class="form-group show-2" style="display:none">
								<label class="col-sm-2 control-label" for="FieldOption">Field Option</label>
								<div class="col-sm-10" id="sparent">
									<select name="option" id="FieldOption" class="form-control" required disabled>
										<option value="">Select Option ... </option>
										<option value="-1" <?php echo ($option == -1 ? "selected" : ""); ?> >Select from category</option>
										<?php
											$arrType = getGVAR('Select_Options');
											foreach ($arrType['name'] as $k => $v)
											{
												$selected = ($option == $arrType['id'][$k] ? "selected" : "");
												echo "<option value={$arrType['id'][$k]} {$selected}>{$v}</option>";
											}
										?>
									</select>
								</div>
							</div>
							<div class="form-group show-3" style="display:none">
								<label class="col-sm-2 control-label" for="optioncat">Category Value Id</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="optioncat" value="<?php echo $optioncat; ?>" id="optioncat" required disabled>
								</div>
							</div>
							<div class="form-group show-1" style="display:none">
								<label class="col-sm-2 control-label" for="FieldValue">Field Value</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="value" value="<?php echo $value; ?>" id="FieldValue">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="FieldClass">Field Class</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="class" value="<?php echo $class; ?>" id="FieldClass">
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="Parameter">Parameter</label>
								<div class="col-sm-10">
									<input type="text" class="form-control" name="parameter" value="<?php echo $parameter; ?>" id="Parameter">
								</div>
							</div>
							
							<div class="form-group div-multilang">
								<label class="col-sm-2 control-label" for="MultiLang">MultiLang</label>
								<div class="col-sm-10">
									<input name="multilang" class="field checkbox multilang" id="MultiLang" type="checkbox" value=1 <?php echo ($multilang=="1" ? "checked" : ""); ?> value=""/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="Active">Active</label>
								<div class="col-sm-10">
									<input name="active" class="field checkbox multilang" id="Active" type="checkbox" value=1 <?php echo ($active=="1" ? "checked" : ""); ?> value=""/>
								</div>
							</div>
							<div class="form-group">
								<label class="col-sm-2 control-label" for="isClass">is Class</label>
								<div class="col-sm-10">
									<input name="isClass" class="field checkbox multilang" id="isClass" type="checkbox" value=1 <?php echo ($isClass=="1" ? "checked" : ""); ?> value=""/>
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
										<a href="?page=fields&subpage=view" class="btn bnt-margin btn-danger ">Cancel</a>
									</div>';
								}
								else
								{
									echo '
									<div class="pull-right">
										<button class="btn btn-success" type="submit" name="saveClose" value="submit">Update</button>
										<a href="?page=fields&subpage=view" class="btn bnt-margin btn-danger ">Cancel</a>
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
	var type = '<?php echo $type?>';
	var selected = '<?php echo $property?>';
	// fieldsTypes
	//		2	Text
	//		3	Number
	//		6	Date
	//		8	Select
	//		10	CheckBox
	//		11	File
	var k1 = $("#FieldType").editableSelect()
	.on('select.editable-select', function(e, li)
	{
		var prop = $(".property");
		var propfield = $(".property-field");
		prop.html("");
		var v = li.val();
		var property = (type == v) ? selected : 1;
		if ( v == 2 )	// Text
		{
			propfield.slideDown()
			add_property(prop, "Text", 1, property);
			add_property(prop, "Text Area", 2, property);
			add_property(prop, "Text Editor", 3, property);
		}
		
		if ( v == 3 )	// Number
		{
			propfield.slideUp()
		}
		
		if ( v == 6 )	// Date
		{
			propfield.slideDown()
			add_property(prop, "Date", 1, property);
			add_property(prop, "Date Time", 2, property);
		}
		
		if ( v == 8 )	// Select
		{
			propfield.slideDown()
			add_property(prop, "single", 1, property);
			add_property(prop, "multi", 2, property);
		}
		
		if ( v == 10 )	// CheckBox
		{
			propfield.slideDown()
			add_property(prop, "single", 1, property);
			add_property(prop, "multi", 2, property);
		}
		
		if ( v == 11 )	// File
		{
			propfield.slideDown()
			add_property(prop, "single", 1, property);
			add_property(prop, "multi", 2, property);
		}
		if ( v == 582 )	// File
		{
			propfield.slideDown()
			add_property(prop, "single", 1, property);
			add_property(prop, "multi", 2, property);
		}
		
		if (v == 8 || v == 9 || v == 10)
		{
			$('.show-1').hide();
			$('.show-2').show();
			
			$('.show-1 .form-control').prop('disabled',true);
			$('.show-2 .form-control').prop('disabled',false);
		}
		else
		{
			$('.show-1').show();
			$('.show-2').hide();
			
			$('.show-1 .form-control').prop('disabled',false);
			$('.show-2 .form-control').prop('disabled',true);
		}
		
		if (li.attr('multilang') == 1)
		{
			$('.div-multilang').show();
		}
		else
		{
			$('.div-multilang').hide();
		}
		
		//$(this).data('editable-select').$input.blur();
	});
	
	var k2 = $("#FieldOption").editableSelect()
	.on('select.editable-select', function(e, li)
	{
		var v = li.val();
		
		if (v == -1)
		{
			$('.show-3').show();
			$('.show-3 .form-control').prop('disabled',false);
		}
		else
		{
			$('.show-3').hide();
			$('.show-3 .form-control').prop('disabled',true);
		}
		
		//$(this).data('editable-select').$input.blur();
	});
	
	k1.data('editable-select').select();
	k2.data('editable-select').select();
	k1.data('editable-select').$input.blur();
	k2.data('editable-select').$input.blur();
	
	function add_property(Div, Name, Value, Property)
	{
		Div.append("<div><input name='property' type='radio' "+((Property==Value)?"checked":"")+" value='"+Value+"' /> "+Name+"</div>")
	}
	
</script>