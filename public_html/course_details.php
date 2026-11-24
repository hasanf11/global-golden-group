<?php
$catid = GetPost("CatId");
$id = GetPost("id");
if ($catid != 83) {
	$catidbanner = GetCatData($catid)["parent"];
} else {
	$catidbanner = $catid;
}

$article = GetArticleData($id);
// var_dump(GetCatData($catid));
?>

<div class="course-details">
	<?php
	require_once 'page_banner.php';
	require_once 'home_upcoming.php';
	?>
	<div class="container">
		<div class="holder">
			<div class="title-apply">

				<div class="title2">
					<div>
						<?php echo $article["name"]; ?>
					</div>
					<a href="?page=course-plan&CatId=<?php echo $catid; ?>&id=<?php echo $id; ?>" class="apply">
						Apply
					</a>
				</div>
				<div class="item-bar"></div>
			</div>
			<a href="<?php echo $article["Img"]; ?>" rel="lightbox;" class="image-holder">
				<img src="<?php echo $article["Img"]; ?>" />
			</a>
			<div class="desc">
				<?php echo $article["description"]; ?>
			</div>

		</div>

	</div>
	<!-- $count=0; -->
	<div id="portfolio-slider" class="portfolio owl-carousel">
		<?php
		foreach ($article["Media"] as $id => $arr) {
			echo '
			<div class="item">
			<a href="' . $arr["image"] . '" rel="lightbox[any]" class="img-holder">
			<div class="img" style="background-image: url(' . $arr["image"] . ');"></div>
			</a>
			</div>
			';
		}
		?>
	</div>
	<script>
		$(document).ready(function() {
			$('#portfolio-slider').owlCarousel({
				loop: true,
				autoplay: true,
				autoplayTimeout: 5000,
				autoplayHoverPause: true,
				rtl: true,
				nav: true,
				dots: false,
				margin: 30,
				responsive: {
					0: {
						items: 1,
					},
					1024: {
						items: 3,
					}
				}
			});
		});
	</script>
</div>