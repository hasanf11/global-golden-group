<script type="text/javascript" src="ckeditor/ckeditor.js"></script>

<?php
	// $texteditoricon="toolbar : [[ 'Source'], ['Bold', 'Italic', 'Underline', 'Superscript', 'Strike'],['TextColor'],['Font','FontSize','RemoveFormat'],['NumberedList','BulletedList','-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock'],['BidiLtr','BidiRtl'],['Link','Unlink','Anchor'],['Image','Table','Flash','SpecialChar','PageBreak','Iframe','Maximize']]";
?>

<textarea contenteditable="true" name="datadescEn" id="datadescEn" class="form-control" rows="10" style="width:100%"></textarea>
<script type="text/javascript">CKEDITOR.replace('datadescEn',{<?php echo @$texteditoricon; ?>});</script>
