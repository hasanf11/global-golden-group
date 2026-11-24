/*Field Array
Id:"2"
MultiLang:"0"
Name:"username"
Label:"User Name"
Option:"0"
Parameter:"0"
Required:"0"
Type:"0"
Active:"0"
Class:""
Value:""


Language Array
id:"3"
name:"Spanish"
tag:"es"
flag:"spanish.jpg"
direction:"ltr"
defaultone:"0"
active:"1"
date:"2017-11-23 16:56:11"*/


var FileType_Image=".jpg,.jpeg,.png,.gif";
var FileType_Video=".ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2";
var FileType_Document=".pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key";

function Create_FieldByJSON(data) {
	// fieldsTypes
	//		2	Text
	//		3	Number
	//		6	Date
	//		8	Select
	//		10	CheckBox
	//		11	File
	
	var ntype = data ['Type'] ;
	var type = parseInt(ntype);
	switch(type) {
		case 2:
		{
			if ( data['property'] == 2 ) return Create_Textarea(data);
			if ( data['property'] == 3 ) return Create_Texteditor(data);
			return Create_Text(data);
		}
		case 3:
		{
			return Create_Number(data);
		}
		case 6:
		{
			if ( data['property'] == 2 ) return Create_Time(data);
			return Create_Date(data);
		}
		case 8:
		{
			return Create_Select(data);
		}
		case 10:
		{
			if ( data['property'] == 2 ) return Create_Radio(data);
			return Create_Checkbox(data);
		}
		case 11:
		{
			return Create_File(data);
		}
		case 59: return Create_Image(data); break;
		case 60: return Create_Video(data); break;
		case 61: return Create_Document(data); break;
		case 62: return Create_Number(data); break;
		case 582: return Create_Browse(data); break;
	}
	return "";
}

function Create_Text(data) {
	var nInput = "";
	if (data['MultiLang'] == 1) {
		for (k in Langs_DB_JSON)
		{
			var lang = Langs_DB_JSON[k];
			var nname = data['ColumnName'];
			var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
			if (lang['tag'] != "")nname+="__"+lang['tag'];

			dataVal=arr_row[nname];
			if(dataVal==undefined) dataVal="";

			if (lang['direction']=="ltr")
			{
				nInput+="<div class='input-group'>";
				nInput+="<span class='input-group-addon'>"+lang['name']+"</span>";
				nInput+="<input dir='auto' type='text' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+"' name='fields["+nname+"]' id='field_"+data['ColumnName']+"' value='"+dataVal+"'>";
				nInput+="</div>";
			} else {
				nInput+="<div class='input-group'>";
				nInput+="<input dir='auto' type='text' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+"' name='fields["+nname+"]' id='field_"+data['ColumnName']+"' value='"+dataVal+"' dir='rtl'>";
				nInput+="<span class='input-group-addon'>"+lang['name']+"</span>";
				nInput+="</div>";
			}
		}
	} else {
		var nname = data['ColumnName'];
		dataVal=arr_row[nname];
		if(dataVal==undefined) dataVal="";

		/*nInput+="<div class='input-group'>";*/
		/*nInput+="<span class='input-group-addon'>English</span>";*/
		nInput+="<input dir='auto' type='text' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' value='"+dataVal+"' "+data['Parameter']+">";
		/*nInput+="</div>";*/
	}

	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>"+nInput+"</div>" +
	"</div>";

	return k;
}

function Create_Textarea(data) {
	var nInput = "";
	if (data['MultiLang'] == 1) {
		for (k in Langs_DB_JSON)
		{
			var lang = Langs_DB_JSON[k];
			var nname = data['ColumnName'];
			if (lang['tag'] != "")nname+="__"+lang['tag'];

			dataVal=data['Caption'];
			if(dataVal==undefined) dataVal="";
			var capClass = "";
			var isCaption = ( data.Caption!=null )
			if ( isCaption )
			{
				capClass = "isCaption";
				nname = data['ColumnName'];
				if ( arr_row[nname] == null ) arr_row[nname] = {};
				if ( typeof arr_row[nname] == "string" ) arr_row[nname] = {};
				if ( arr_row[nname][data['nid']] == null ) arr_row[nname][data['nid']] = {};
				dataVal = arr_row[nname][data['nid']][k];
			}

			if (lang['direction']=="ltr")
			{
				nInput+="<div class='input-group'>";
				nInput+="<span class='input-group-addon'>"+lang['name']+"</span>";
				nInput+="<textarea lang='"+k+"' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+" "+capClass+"' name='fields["+nname+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+" nid='"+data['nid']+"' >"+dataVal+"</textarea>";
				nInput+="</div>";
			}
			else
			{
				nInput+="<div class='input-group'>";
				nInput+="<textarea lang='"+k+"' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+" "+capClass+"' name='fields["+nname+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+" dir='rtl' nid='"+data['nid']+"' >"+dataVal+"</textarea>";
				nInput+="<span class='input-group-addon'>"+lang['name']+"</span>";
				nInput+="</div>";
			}
		}
	} else {
		var nname = data['ColumnName'];
		dataVal=arr_row[nname];
		if(dataVal==undefined) dataVal="";
		var capClass = "";
		var isCaption = ( data.Caption!=null )
		if ( isCaption )
		{
			capClass = "isCaption";
			dataVal = data['Caption'];
		}

		/*nInput+="<div class='input-group'>";*/
		/*nInput+="<span class='input-group-addon'>English</span>";*/
		nInput+="<textarea lang='1' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control "+data['Class']+" "+capClass+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+" nid='"+data['nid']+"' >"+dataVal+"</textarea>";
		/*nInput+="</div>";*/
	}

	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+data['ColumnName']+"</label>" +
	"<div class='col-sm-10'>"+nInput+"</div>" +
	"</div>";

	return k;
}

function Create_Texteditor(data) {
	/*
	*/
	var icons = "";
	var icons_rtl = "";
	var icons = "{toolbar : [[ 'Source'], ['Bold', 'Italic', 'Underline', 'Superscript', 'Strike'],['TextColor'],['Font','FontSize','RemoveFormat'],['NumberedList','BulletedList','-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock'],['BidiLtr','BidiRtl'],['Link','Unlink','Anchor'],['Image','Table','Flash','SpecialChar','PageBreak','Iframe','Maximize']]}";
	var icons_rtl = "{toolbar : [[ 'Source'], ['Bold', 'Italic', 'Underline', 'Superscript', 'Strike'],['TextColor'],['Font','FontSize','RemoveFormat'],['NumberedList','BulletedList','-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock'],['BidiLtr','BidiRtl'],['Link','Unlink','Anchor'],['Image','Table','Flash','SpecialChar','PageBreak','Iframe','Maximize']],contentsLangDirection:'rtl'}";

	var nInput = "";

	if (data['MultiLang'] == 1) {
		for (k in Langs_DB_JSON)
		{
			var lang = Langs_DB_JSON[k];
			var nname = data['ColumnName'];
			if (lang['tag'] != "")nname+="__"+lang['tag'];

			dataVal=arr_row[nname];
			if(dataVal==undefined) dataVal="";

			nInput+="<div class='col-lg-12 txt-editor'>";
			nInput+="<div class='label1 "+data['Class']+"' style='float:"+(lang['direction']=="ltr"?"left":"right")+";' >"+lang['name']+"</div>";
			nInput+="<textarea nname='"+nname+"' onchange='onChangeArrVal(this)' contenteditable='true' class='form-control' name='fields["+nname+"]' id='field_"+nname+"' "+data['Parameter']+">"+dataVal+"</textarea>";
			nInput+="<script type='text/javascript'>CKEDITOR.replace('field_"+nname+"',"+(lang['direction']=="ltr"?icons:icons_rtl)+");</script>";
			nInput+="<script type='text/javascript'>CKEDITOR.instances['field_"+data['ColumnName']+"'].on('blur', function(){ onChangeArrVal('#field_"+data['ColumnName']+"'); });</script>";
			nInput+="</div>";
		}
	} else {
		var nname = data['ColumnName'];
		dataVal=arr_row[nname];
		if(dataVal==undefined) dataVal="";

		nInput+="<div class='col-lg-12 txt-editor'>";
		nInput+="<textarea nname='"+nname+"' onchange='onChangeArrVal(this)' contenteditable='true' class='form-control "+data['Class']+"' name='fields["+nname+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+">"+dataVal+"</textarea>";
		nInput+="<script type='text/javascript'>CKEDITOR.replace('field_"+data['ColumnName']+"',"+icons+");</script>";
		nInput+="<script type='text/javascript'>CKEDITOR.instances['field_"+data['ColumnName']+"'].on('blur', function(){ onChangeArrVal('#field_"+data['ColumnName']+"'); });</script>";
		nInput+="</div>";
	}

	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >"+"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>"+nInput+"</div>";

	return k;
}

function Create_Number(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input dir='auto' type='number' nname='"+nname+"' onchange='onChangeArrVal(this)' min='0' "+( data ['Type'] == 62 ? "step='any'" : "" )+" value='"+arr_row[data['ColumnName']]+"' class='form-control "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+">" +
	"</div>" +
	"</div>";

	return k;
}

function Create_Date(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input dir='auto' type='text' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control default-date-picker "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' size='16' value='"+arr_row['indate']+"' "+data['Parameter']+">" +
	"</div>" +
	"</div>";

	return k;
}

function Create_Time(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var date = arr_row[data['ColumnName']];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input dir='auto' type='datetime-local' nname='"+nname+"' onchange='onChangeArrVal(this)' class='form-control default-date-picker "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' size='16' value='"+date+"' "+data['Parameter']+">" +
	"</div>" +
	"</div>";
	return k;
}

function Create_Select(data) {
	var nname = data['ColumnName'];
	var dataVal = arr_row[nname];
	var optionStr = "";
	var $ValTxt = "";
	var ajax = "";
	var script = "";

	if ( data['OptionCat'] == 0 )
	{
		var options = Options_DB_JSON[data['Option']];
		for (var i in options)
		{
			var k = options[i];
			optionStr += "<div class='s-item' data-value='"+i+"'>"+k+"</div>";
		}
		$ValTxt = Options_DB_JSON[data['Option']][arr_row[data['ColumnName']]]
	}
	else
	{
		ajax = " s-ajax='fields/options_cat.ajax.php?nid="+data['OptionCat']+"' s-ajax-limit='20' s-ajax-last=''";
		script = "<script>$.ajax({url: 'fields/options_cat.ajax.php?default="+dataVal+"'})\n.done(function(r){\n$('#field_"+data['ColumnName']+"').parent().find('.s-search').val(r);\n})\n</script>";
	}

	if ($ValTxt == undefined) {
		$ValTxt = '';
	}

	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var multi = data['property']==2;

	var k = "<div class='form-group "+nClass+"' "+nDpClass+"'>" +
	"<label class='col-sm-2 control-label' for='sectionIcon'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<div class='s-search-holder form-control' s-multiple='"+multi+"' "+ajax+">" +
	"<div class='s-tags'>" +
	"<input dir='auto' type='text' class='s-search' value='"+$ValTxt+"'/>" +
	"<div class='clear'></div>"+
	"</div>"+
	"<input type='hidden' class='s-value' nname='"+nname+"' value="+arr_row[data['ColumnName']]+" onchange='"+(data['isClass'] == 1 ? "onChangeArrValClass" : "onChangeArrVal")+"(this)' id='field_"+data['ColumnName']+"' name='fields["+data['ColumnName']+"]'>" +
	"<div class='s-list'>" +
	optionStr +
	"</div>" +
	"</div>" +
	"</div>" +
	script +
	"</div>";

	return k;
}

function Create_Radio(data) {
	var nname = data['ColumnName'];
	var optionStr = "";
	if ( data['OptionCat'] == 0 )
	{
		var options = Options_DB_JSON[data['Option']];
		for (var i in options)
		{
			var k = options[i];
			optionStr += "<label class='checkbox-inline-flex-warp'>";
			optionStr += "<input type='radio' nname='"+nname+"' onchange='onChangeArrVal(this)' class='"+data['Class']+"' name='fields["+data['ColumnName']+"]' value='"+i+"' "+(arr_row[data['ColumnName']]==i?"checked":"")+" "+data['Parameter']+">"+k
			optionStr += "</label>"
		}
		
	}
	else
	{
		var options = []; // OptionsCat_DB_JSON[data['OptionCat']];
		for (var i in options)
		{
			var k = options[i]['name'];
			optionStr += "<label class='checkbox-inline-flex-warp'>";
			optionStr += "<input type='radio' nname='"+nname+"' onchange='onChangeArrVal(this)' class='"+data['Class']+"' name='fields["+data['ColumnName']+"]' value='"+i+"' "+(arr_row[data['ColumnName']]==i?"checked":"")+" "+data['Parameter']+">"+k
			optionStr += "</label>"
		}
		
	}
	
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10 checkbox-inline-flex'>" +optionStr+"</div>" +
	"</div>";
	
	return k;
}

function Create_Checkbox(data) {
	var nname = data['ColumnName'];
	var optionStr = "";
	if (data['Option']==0)
	{
		optionStr += "<label class='checkbox-inline-flex-warp'>";
		optionStr = "<input type='checkbox' nname='"+nname+"' onchange='onChangeArrVal(this)' name='fields["+data['ColumnName']+"]' class='field checkbox multilang "+data['Class']+"' value='1' "+(arr_row[data['ColumnName']]==1 ? "checked" : "")+" "+data['Parameter']+"/>"+data['ColumnName'];
		optionStr += "</label>"
	}
	else
	{
		var obj = JSON.parse( arr_row[data['ColumnName']] );
		var options = Options_DB_JSON[data['Option']];
		for (var i in options)
		{
			var k = options[i];
			optionStr += "<label class='checkbox-inline-flex-warp'>";
			optionStr += "<input type='checkbox' nname='"+nname+"' onchange='onChangeArrVal(this)' class='field checkbox multilang "+data['Class']+"' name='fields["+data['ColumnName']+"]["+i+"]' value='1' "+(obj[i]==1?"checked":"")+" "+data['Parameter']+">"+k;
			optionStr += "</label>"
		}
	}
	
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var k = "<div class='form-group  "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10 checkbox-inline-flex'>" +optionStr+"</div>" +
	"</div>";
	
	return k;
}

function Create_File(data) {
	var article = $("input[name=id][type=hidden]").val();
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var multi = data['property']==2?"multi=1":"multi=0";
	var dataVal = arr_row[nname];
	if(dataVal==undefined) dataVal="";

	var k = 
	"<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input type='hidden' class='file-"+data['ColumnName']+"-text' name='files["+data['ColumnName']+"]' nname='"+data['ColumnName']+"' value='"+dataVal+"'>" +
	"<input type='hidden' class='form-control' value='"+data["Id"]+"' name='field_id'>"+
	"<div class='form-control "+data['Class']+" btn' onclick='select_file(this)' nname='"+data['ColumnName']+"' target='file-"+data['ColumnName']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' "+data['Parameter']+" "+multi+">select a file</div>" +
	"<div class='col-sm-10 files-holder file-"+data['ColumnName']+"' field_id='"+data['Id']+"'></div>" +
	"<script> if ( '"+dataVal+"'.length > 0 ) $.ajax({url: 'media_manager/ajax_img.php', dataType: 'json', data: {article: "+article+", field: "+data['Id']+" } }).done( function(r){ selected('file-"+data['ColumnName']+"', r)} )</script>" +
	"</div>" +
	"</div>";
	
	return k;
}

function Create_Browse(data) {
	var article = $("input[name=id][type=hidden]").val();
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var multi = data['property']==2?"multiple":"multi=0";
	var dataVal = arr_row[nname];
	if(dataVal==undefined) dataVal="";
	var id = arr_row['id'];
	var k = 
	"<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input type='hidden' class='file-"+data['ColumnName']+"-text' name='files["+data['ColumnName']+"]' nname='"+data['ColumnName']+"' value='"+dataVal+"'>" +

	"<input type='hidden' class='form-control' value='"+data["Id"]+"' name='field_id'>"+
	"<div class='form-group extraTD pictureTD attachmentTD fileTD soundTD videoTD'>"+
	"<div class='col-sm-10'>"+
	"<input type='file' class='form-control' onchange='onUploadImage(this)' name='upfile[]' id='upfile' accept='.jpg,.jpeg,.png,.gif,.pdf,.doc,.ppt,.odt,.pptx,.docx,.pps,.ppsx,.xls,.xlsx,.key,.ogv,.mp4,.m4v,.mov,.wmv,.avi,.mpg,.3gp,.3g2' "+multi+" /><input type='hidden' class='upload-ids' name='uploadedFiles'>"+
	"<div class='upload-handlers' field-id="+data["Id"]+" field-text="+data["ColumnName"]+"></div>"+
	"</div>"+
	"</div>" +
	"<script> if ( '"+id+"'.length > 0 ) $.ajax({url: 'media_manager/ajax_img.php', dataType: 'json', data: {article: "+id+", field: "+data['Id']+" } }).done( function(r){ selected('upload-handlers', r)} )</script>" +
	"</div>" +
	"</div>";
	
	return k;
}
function Create_Image(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input type='file' class='form-control "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' accept='"+FileType_Image+"' "+data['Parameter']+"/>" +
	"</div>" +
	"</div>";
	
	return k;
}

function Create_Video(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input type='file' class='form-control "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' accept='"+FileType_Video+"' "+data['Parameter']+"/>" +
	"</div>" +
	"</div>";
	
	return k;
}

function Create_Document(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='form-group "+nClass+"' "+nDpClass+" >" +
	"<label class='col-sm-2 control-label' for='field_"+data['ColumnName']+"'>"+nLable+"</label>" +
	"<div class='col-sm-10'>" +
	"<input type='file' class='form-control "+data['Class']+"' name='fields["+data['ColumnName']+"]' id='field_"+data['ColumnName']+"' accept='"+FileType_Document+"' "+data['Parameter']+"/>" +
	"</div>" +
	"</div>";
	
	return k;
}

function Create_Button(data) {
	var nDepended = (data['Class'] != "" && data['Class'] != undefined ? data['Class'] : false );
	var nClass = (nDepended ? "depended" : "" );
	var nDpClass = (nDepended ? "dp='"+data['Class']+"'" : "" );
	var nLable = (data['Label']!=undefined?data['Label']:data['ColumnName']);
	var nname = data['ColumnName'];
	var k = "<div class='pull-right "+nClass+"' "+nDpClass+" >" +
	"<button type='submit' nname='"+nname+"' onchange='onChangeArrVal(this)' class='btn btn-success' value='submit' "+data['Parameter']+">Update</button>" +
	"</div>";
	
	return k;
}

function onChangeArrVal(xthis) {
	
	if ( typeof(xthis) == "string" )
	{
		var kkk = CKEDITOR.instances[xthis.substr(1)];
		var nname = $(xthis).attr('nname');
		var nval = kkk.getData();
	}
	else
	{
		var nname = $(xthis).attr('nname');
		var nval = $(xthis).val();
		if ( $(xthis).hasClass("isCaption") )
		{
			var nid = $(xthis).attr('nid');
			var lang = $(xthis).attr('lang');
			var json = File_GetJson(nname);
			if ( json[nid] == null ) json[nid] = {};
			json[nid][lang] = nval;
			File_SetJson(nname, json);
			return
		}

	}
	
	arr_row[nname] = nval;
}

function onChangeArrValClass(xthis) {
	onChangeArrVal(xthis);
	
	var nOption = $('option:selected', xthis);
	var nClass = nOption.attr('dp');
	
	$(".depended").removeClass('active');
	$(".depended input").prop('disabled',true);
	$(".depended[dp='"+nClass+"']").addClass('active');
	$(".depended[dp='"+nClass+"'] input").prop('disabled',false);
}

function DynamicFieldsInit() {
	var groups = $(".dynamic-field");
	
	groups.each(function(index, item)
	{
		var struct = $(item).attr('struct');
		var arr = JSON.parse( struct );
		var kk = Create_FieldByJSON(arr);
		var html = $(kk).html();
		$(item).html(html);
	});
}

function File_GetJson(name)
{
	var json = arr_row[name];
	if ( json == null)  json={};
	if ( typeof json == "string") try{json=JSON.parse(json);} catch(e){json={}}
	return json;
}

function File_SetJson(name, json)
{
	arr_row[name] = json;
	var txt = JSON.stringify(json);
	$(".file-"+name+"-text").val(txt);

}

function select_file(xthis)
{
	var nthis = $(xthis);
	var name = nthis.attr('nname');
	var multi = nthis.attr('multi');
	var json = File_GetJson(name);
	delete json.default;
	var value = Object.keys(json).join(",");
	popUpWindow("media_manager/select.php?multi="+multi+"&field="+name+"&val="+value);
}

function selected(field, arr)
{
	var arr1 = [];
	var div = $("."+field);
	var field_id = div.attr('field-id');
	var input = $("."+field+"-text");
	var nname = input.attr('nname');
	var json1 = {};
	var json = File_GetJson(nname);
	div.html('');
	for (var k of Object.values(arr))
	{
			// alert(k.id);
			try
			{	
				var name = Fields_DB_JSON[field_id]['ColumnName'];
				var nMulti = Fields_DB_JSON[field_id]['MultiLang'];
				var nLabel = Fields_DB_JSON[field_id]['Label'];
			// if ( json1[k.id] != null ) continue;
			
			json1[k.id] = ( json[k.id] != null ) ? json[k.id] : { 1: k.name };
			div.append("<div class='img' nid='"+k.id+"'><div class='set-default "+(k.default==1?"active":"")+"' rid='"+field_id+"' nid='"+k.id+"' nname='"+name+"' onclick='default_file(this)'></div><img src='"+k.file+"'><input style='width:100%' type='text' class='name' name='upload["+k.image_id+"]' nname='"+name+"' value='"+k.name+"' nid='"+k.id+"' ><div class='delet' image-id='"+k.image_id+"'>X</div></div>");		
		}
		// <div class='name' onclick=\"ShowChangeCaption(this, '"+name+"', '"+nMulti+"', '"+nLabel+"')\" rid='"+field_id+"' nid='"+k.id+"' nname='"+name+"' value='"+k.name+"' >"+k.name+"</div>
		catch (e){console.log(e);}
	}
	
	File_SetJson(nname, json1);
}


function default_file(xthis)
{
	var nthis = $(xthis);
	var nid = nthis.attr("nid");
	var name = nthis.attr("nname");
	var parent = nthis.parents('.files-holder');
	var divs = parent.find('.set-default');

	var article = $("input[type=hidden][nname="+name+"]");
	var json = File_GetJson(name);
	json.default = nid;
	File_SetJson(name, json);

	divs.removeClass('active')
	nthis.addClass('active');
}

function ShowChangeCaption(xthis, multi, label, callback=null)
{
	var nthis = $(xthis);
	var nid = nthis.attr("nid");
	var name = nthis.attr("nname");
	var caption = nthis.attr("value");
	var json = File_GetJson(name);
	if ( json[nid] == null ) json[nid] = {};

	var data = [];
	data.nid = nid;
	data.Label = label;
	data.Caption = caption;
	data.MultiLang = multi;
	data.ColumnName = name;
	CapHTML = $("<div><div class='caption-holder'></div></div>");
	var fields = Create_Textarea(data);
	CapHTML.append(fields);
	CapHTML.append("<div class='btn-holder'><div class='btn save' onclick='save_caption(this,"+nid+")'>Ok</div></div>")
	popUpHTML(CapHTML.html())
	var SaveBtn = $(".caption-holder").find(".save")
	if ( typeof callback === "function" ) SaveBtn.click(function(){callback(xthis, CapHTML)})
}

function save_caption(xthis, imageid)
{
	var newVal = $(xthis).parent().siblings(".form-group").find("#field_browse").val();	
	$.each( $(".name") , function( key, value ) {
		if(value.getAttribute("nid") == imageid){
			value.textContent=newVal;
		}
	});
	Shadowbox.close();
}
function onUploadImage(xThis)
{	
	var nthis = $(xThis)[0].files;
	var len = nthis.length;

	if(len==0) return;

	var handler = $(".upload-handlers");
	var field_id = handler.attr("field-id");
	
	var name = Fields_DB_JSON[field_id]['ColumnName'];
	var nMulti = Fields_DB_JSON[field_id]['MultiLang'];
	var nLabel = Fields_DB_JSON[field_id]['Label'];
	var i = 0; 
	for (let file of Object.values(nthis))
	{
		var file_name = file.name;
		var last = file_name.lastIndexOf(".");
		file_name = file_name.substring(0, last);

		var item = $(`<div class='upload-handler'>
			<div class='btn'>Replay</div>
			<div class='upload-item'></div>
			<input style='width:100%' type='text' class='name' name='upload[${i}]' nname='${name}' value='${file_name}' nid='${i}' >
			</div>
			<div class='progress-handler'>
			<div class='progress-item'></div>
			</div>`);
		i++;
		handler.append(item);

		var link = window.URL.createObjectURL(file);
		item.find(".upload-item").css("background-image", "url('"+link+"')")

		var size = file.size;
		if (size > (Math.pow(1024,5) * 3))
		{
			MyAlert('File Exceeds limit must be under 3MB');
		}

		var Type = file.type.split('/');
		var FileData =
		{
			Ext: Type[1],
			Type: Type[0],
			SaveName : (new Date).valueOf() +'.'+Type[1]
		}

		let formdata = new FormData();
		formdata.append('SaveName',FileData.SaveName);
		formdata.append('Type',FileData.Type);
		formdata.append('Ext',FileData.Ext);
		formdata.append("file[]", file);
		var ajax = upload_image(formdata, item);

		ajax.done(function(r){
			var vals=$(xThis).parent().find('.upload-ids').val();
			if (vals) {
				vals = vals.split(',');
			}
			else {
				vals = [];
			}
			vals.push(r.files);
			vals = vals.join(',');

			$(xThis).parent().find('.upload-ids').val(vals);
		});
	}

}

function uploading(e)
{
	if ( this.Holder == null ) return;
	if(e.lengthComputable)
	{
		var max = e.total;
		var current = e.loaded;
		var Perc = ((current * 100)/max).toFixed(0);

		var holder = $(this.Holder);
		var Button = holder.find('.btn');
		var Loader = holder.find('.progress-item');
		Loader.css("width", Perc+"%");

		if (Perc == 100)
		{
			Button.text("OK");
			Button.addClass("complete");
			holder.addClass('complete');
		}
	}
}

function upload_image(formdata, item, xthis=null)
{
	if ( xthis != null )
	{
		$(xthis).hide();
		item.find(".btn").off('click');
	}
	item.removeClass("complete");
	item.find(".complete").removeClass("complete");

	var ajax = $.ajax(
	{
		url: "media_manager/uploading.php",
		data : formdata,
		cache:false,
			processData: false,  // tell jQuery not to process the data
			contentType: false,  // tell jQuery not to set contentType
			type: "post",
			dataType: "json",
			xhr: function()
			{
				var n_xhr = $.ajaxSettings.xhr();
				if(n_xhr.upload)
				{
					n_xhr.upload.Holder = item;
					n_xhr.upload.addEventListener("progress", uploading, false);
				}
				return n_xhr;
			}
		})
	.done(function(r)
	{
		item.find(".btn").addClass("complete");
		item.find(".btn").text("OK");
	})
	.error(function(r)
	{
		item.find(".btn").addClass("complete");
		item.find(".btn").text("Replay");

		item.find(".btn").on('click', function(){ upload_image(formdata, item, this); });
	})

	return ajax;
}
