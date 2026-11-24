<?php
$catid = GetPost("CatId");
$catidbanner = GetCatData($catid)['parent'];
$catdata = GetCatData($catid);
$methods = FindCatData($catidbanner);
// var_dump($articles);
?>
<div class="method-details">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder">
			<div class="title-apply">
				<div class="title"><?php echo $catdata["name"]; ?></div>
				<div class="item-bar"></div>
			</div>
			<?php
			echo '
			<div class="desc">
			' . $catdata["full-desc"] . '
			</div>
			';
			?>

		</div>
	</div>
</div>
<div class="learning-methods">
	<div class="container">
		<div class="holder">
			<?php
			echo '<div class="methods-list">';
			foreach ($methods as $id => $arr) {
				echo '
				<a href="?page=method-details&CatId=' . $id . '" class="method-item">
				<div class="img-holder">
				<img src="' . $arr["Img"] . '">
				<div class="text-holder">
				<div class="item-title">' . $arr["name"] . '</div>
				</div>
				</div>
				</a>
				';
			}
			echo '</div>';

			?>
		</div>
	</div>
</div>