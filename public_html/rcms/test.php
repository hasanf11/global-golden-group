<?php 
if (!empty($_REQUEST)) {
	var_dump($_REQUEST);
}
?>
<form>
	<input name="name[1]">
	<input name="name[2]">
	<input name="name[3]">
	<button type="submit">submit</button>
</form>