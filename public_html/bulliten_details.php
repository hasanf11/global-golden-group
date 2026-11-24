<?php
$id = GetPost("id");
$catidbanner = GetArticleData($id)['categoryid'];
$catdata = GetCatData($catidbanner);
$data = GetArticleData($id);
// $articles = findArticle($id);
// var_dump($articles);
?>
<div class="bulliten-details">
	<?php
	require_once 'page_banner.php';
	?>
	<div id="portfolio-slider" class="portfolio owl-carousel">
		<?php
		foreach ($data["Media"] as $id => $arr) {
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
	<div class="container">
		<div class="holder">
			<?php

			if (!empty($data)) {
				echo '
				<div class="title">' . $data["name"] . '</div>
				<div class="desc">' . $data["description"] . '</div>
				';
			}
			?>
		</div>
	</div>
	<!-- $count=0; -->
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