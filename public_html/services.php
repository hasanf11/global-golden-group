<?php
$catid = GetPost("CatId");
$catsub  = FindCatData($catid);

if (sizeof($catsub) > 0) {
	$catidbanner = GetCatSpecial("services");
	$catdata = GetCatData($catidbanner);
} else {
	$catidbanner = GetCatData($catid)['parent'];
}
$articles = FindCatData($catidbanner);

$article = findArticle($catid);

$catdata1 = GetCatData($catid)['parent'];
if ($catdata1 == 1) {
	$catdata1 = $catid;
}

$q = "select id, name, pos
from datacategory
where parent = $catdata1  and active =1
order by pos";
$res = SendQuery($q);
$catsub1 = db_array($q);

?>
<div class="services">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder1">
			<?php

			echo '<div  >' . GetCatData($catdata1)['name'] . ' <i class="icon fas fa-chevron-right"></i>
			';
			foreach ($catsub1 as $id => $arr) {

				if ($arr['id'] == $catid) {
					$active = "active";
				} else {
					$active = "";
				}



				echo '<a href="?page=services&CatId=' . $arr['id'] . '" class="main-title ' . $active . ' ">' . $arr['name'] . ' </a>
			';
			}
			echo '</div>';
			?>
		</div>
		<div class="holder">
			<div class="desc"><?php echo GetCatData($catidbanner)["full-desc"]; ?></div>
			<?php
			if (sizeof($catsub) > 0) {

				echo '<div class="services-list">';
				foreach ($articles as $id => $arr) {
					echo '
					<a href="?page=services&CatId=' . $id . '" class="membership-item">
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
				$arr = GetCatData($catid);
				// var_dump($arr);
				// foreach ($articles as $id => $arr) {
				echo '
				<div class="service">
				<div class="title-apply">
				<div class="title">
				<div class="item-title">' . $arr["name"] . '</div>
				</div>
				<div class="item-bar"></div>
				<div class="apply-details">
				<a href="?page=contact#form" class="apply">
				More Details
				</a>
				</div>
				</div>
				
				<div class="item-desc">' . $arr["full-desc"] . '</div>
				</div>
				';
				// }
			}
			?>
		</div>
	</div>
	<?php if (sizeof($catsub) == 0) : ?>
	<!-- $count=0; -->
	<div id="portfolio-slider" class="portfolio owl-carousel">
		<?php
			foreach ($articles as $id => $arr) {
				echo '
				<div class="item">
				<div class="img-holder">
				<div class="img" style="background-image: url(' . $arr["Img"] . ');"></div>
				</div>
				</div>
				';
			}
			?>
		<!-- 		<div class="item">
				<div class="img-holder">
					<div class="img" style="background-image: url('img/1.jpg');"></div>
				</div>
			</div>
			<div class="item">
				<div class="img-holder">
					<div class="img" style="background-image: url('img/1.jpg');"></div>
				</div>
			</div>
			<div class="item">
				<div class="img-holder">
					<div class="img" style="background-image: url('img/1.jpg');"></div>
				</div>
			</div>
		-->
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
	<?php endif ?>
</div>