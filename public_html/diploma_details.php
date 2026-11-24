<?php
$catid = GetPost("CatId");
$catidbanner = GetCatData($catid)["parent"];
$catdata = GetCatData($catid);

$articles = findArticle($catid);
$strategicid = GetCatSpecial("strategic");
$Joumanaid = GetCatSpecial("Joumana");
$Joumanadata = GetCatData($Joumanaid);

$all = " All";
if (empty($articles)) {
	$all = "";
}
// var_dump($articles);
?>
<div class="diploma-details">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<?php if ($catid == 71) : ?>
			<div class="headtitle"><?php echo $Joumanadata['full-desc']; ?></div>
		<?php endif ?>
		<div class="holder">
			<div class="title-apply">
				<div class="title">
					<?php echo GetCatData($catid)['name']; ?>
				</div>
				<div class="apply-details">
					<a href="?page=course-plan&CatId=71&action=details&s=1" class="apply">
						Request Details
					</a>
					<a href="?page=course-plan&CatId=71&s=1" class="apply">
						Apply<?php echo $all ?>
					</a>
				</div>
				<div class="item-bar"></div>
			</div>

			<?php
			echo '<div class="desc">' . $catdata["full-desc"] . '</div>';

			if (!empty($articles) && $catid == $strategicid) {
				$membershipid = GetCatSpecial("membershiplevel");
				$membershipArticles = findArticle($membershipid);
				foreach ($membershipArticles as $id0 => $arr0) {
					echo '<div class="certificates-list">';
					echo '
					<div class="img-holder">
					<img src="' . $arr0["Img"] . '">
					</div>
					';
					foreach ($articles as $id => $arr) {
						if ($id0 == $arr["membership-level"]) {

							echo '
							<div class="membership-item">
							<div class="text-holder">
							<a href="?page=course-details&CatId=' . $catid . '&id=' . $id . '"  class="item-title">' . $arr["name"] . '</a>
							<div style="display:flex;">
							<a href="?page=course-details&CatId=' . $catid . '&id=' . $id . '&action=details" class="apply">
							Details
							</a>
							<a href="?page=course-plan&CatId=' . $catid . '&id=' . $id . '" class="apply">
							Apply
							</a>
							</div>
							</div>
							</div>
							';
						}
					}
					echo '</div>';
				}
			}
			?>
		</div>
	</div>
	<!-- $count=0; -->
	<div id="portfolio-slider" class="portfolio owl-carousel">
		<?php

		foreach ($catdata["Media"] as $id => $arr) {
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