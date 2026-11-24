<script type="text/javascript" src="../jquery.js"></script>

<!-- Smart Select -->
<link rel="stylesheet" href="smartselect/smartselect.css">
<script src="smartselect/smartselect.js"></script>

<style>
* {
	box-sizing: border-box;
	font-family: arial;
	font-size: 15px;
}
.clear {
	clear: both;
}
</style>
<?php 
if(@$_POST) {
	$Ids = $_POST['id'];
	echo $Ids;
	$ArrId = preg_split("/(?:,)(?=(?:[^']*'[^']*')$)/", $Ids);
	var_dump($ArrId);
}
?>
<form method="post" autocomplete="off">	

	<!-- Smart Search Elemet -->
	<div class="s-search-holder" s-multiple="false">
		<div class="s-tags">
			<input type="text" class="s-search" name="s['name']"/>
			<div class="clear"></div>
		</div>
		<input type="hidden" class="s-value" name="s['id']">
		<div class="s-list">
			<div class="s-item" data-value="1">Item 1</div>
			<div class="s-item" data-value="2">Item 2</div>
			<div class="s-item" data-value="3">Item 3</div>
			<div class="s-item" data-value="4">Item 4</div>
			<div class="s-item" data-value="5">Item 5</div>
			<div class="s-item" data-value="6">Item 6</div>
			<div class="s-item" data-value="7">Item 7</div>
			<div class="s-item" data-value="8">Item 8</div>
		</div>
	</div>

	<div class="s-search-holder" s-multiple="true">
		<div class="s-tags">
			<input type="text" class="s-search" name="sm['name']"/>
			<div class="clear"></div>
		</div>
		<input type="hidden" class="s-value" name="id">
		<div class="s-list">
			<div class="s-item" data-value="1">Item 1</div>
			<div class="s-item" data-value="2">Item 2</div>
			<div class="s-item" data-value="3">Item 3</div>
			<div class="s-item" data-value="4">Item 4</div>
			<div class="s-item" data-value="5">Item 5</div>
			<div class="s-item" data-value="6">Item 6</div>
			<div class="s-item" data-value="7">Item 7</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
			<div class="s-item" data-value="8">Item 8</div>
		</div>
	</div>

	<div class="s-search-holder" s-multiple="false" s-ajax="url.php" s-ajax-limit="20" s-ajax-last="">
		<div class="s-tags">
			<input type="text" class="s-search" name="s['name']"/>
			<div class="clear"></div>
		</div>
		<input type="hidden" class="s-value" name="s['id']">
		<div class="s-list" onscroll="SmartScrollFilter($(this).parents('.s-search-holder'));">
			
		</div>
	</div>

	<button>submit</button>
</form>