<?php
$catid = GetPost("CatId");
$catsub  = FindCatData($catid);
if (sizeof($catsub) > 0) {
	$catidbanner = GetCatSpecial("learningmethods");
	$catdata = GetCatData($catidbanner);
} else {
	$catidbanner = GetCatData($catid)['parent'];
}
$articles = FindCatData($catidbanner);
$allArticles = findArticle($catidbanner);
// var_dump($catData);
?>
<div class="learning-methods">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder">
			<div class="desc"><?php echo $catdata["full-desc"]; ?></div>
			<?php
			if (sizeof($catsub) > 0) {

				echo '<div class="methods-list">';
				foreach ($articles as $id => $arr) {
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
			} else {
				foreach ($articles as $id => $arr) {
					echo '
					<div class="method">
					<div class="title-apply">
					<div class="title">' . $arr["name"] . '</div>
					<div class="item-bar"></div>
					</div>
					<div class="item-desc">' . $arr["full-desc"] . '</div>
					</div>
					';
				}
			}
			?>
		</div>
	</div>
</div>