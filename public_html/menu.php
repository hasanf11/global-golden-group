<?php
$catid = GetCatSpecial("Menu");
$catData = FindCatData($catid);
$menu = PrintMenu($catData);
// var_dump($menu);
?>

<div class="menu">

	<a href="?page=home" class="im-holder">
		<img class="img" src="img/icon.png">
	</a>
	<div class="a">
		<?php
		echo $menu;
		?>
	</div>
	<div class="menu-toggle-open fas fa-bars"></div>
	<div class="menu-toggle-close">X</div>
</div>
<div class="menu-toggle-list">
	<?php
	echo $menu;

	?>
</div>
<script>
	$(".menu-item").mouseenter(function() {
		$(this).find(".dropdown").addClass("active");
	});
	$(".menu-item").mouseleave(function() {
		$(this).find(".dropdown").removeClass("active");
	});
	$(".menu-toggle-open").click(function() {
		$(".menu-toggle-list").addClass("active");
		$(".menu-toggle-open").hide();
		$(".menu-toggle-close").show();
	});
	$(".menu-toggle-close").click(function() {
		$(".menu-toggle-list").removeClass("active");
		$(".menu-toggle-open").show();
		$(".menu-toggle-close").hide();
	});
</script>