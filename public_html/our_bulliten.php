<?php
$catid = GetPost("CatId");
$catidbanner = $catid;
$catdata = GetCatData($catid);

$articles = findArticle($catid, ['Order' => 'order by dt.time desc']);
// var_dump($articles);
?>
<div class="our-bulliten">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder">

			<?php

			if (!empty($articles)) {

				echo '<div class="bullitens-list">';
				foreach ($articles as $id => $arr) {

					echo '
					<div class="bulliten-item">
					<a href="?page=bulliten-details&id=' . $id . '" class="img-holder">';
					$i = 0;
					foreach ($arr["Media"] as $key => $value) {
						if ($i > 0) {
							break;
						}
						echo '<img src="' . $value["image"] . '">';
						$i++;
					}
					echo '</a>
					<div class="text-holder">
					<a href="?page=bulliten-details&id=' . $id . '" class="item-title">' . $arr["name"] . '</a>
					<div class="item-desc">' . strip_tags(getparttext($arr["description"], 150)) . '...</div>
					</div>
					</div>
					';
				}
				echo '</div>';
			}

			?>
		</div>
	</div>
	<!-- $count=0; -->
	<!-- <div id="portfolio-slider" class="portfolio owl-carousel"> -->
	<?php
	// foreach ($catdata["Media"] as $id => $arr) {
	// 	echo '
	// 	<div class="item">
	// 	<div class="img-holder">
	// 	<div class="img" style="background-image: url('.$arr["image"].');"></div>
	// 	</div>
	// 	</div>
	// 	';
	// }
	?>
	<!-- </div> -->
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