<?php
$catid = GetPost("CatId");
$catidbanner = GetCatData($catid)['parent'];
$articles = findArticle($catid);
$q = "select id, name, pos
from datacategory
where parent = $catidbanner  
order by pos

";
$res = SendQuery($q);
$catsub = db_array($q);


?>
<div class="about">
	<?php
	require_once 'page_banner.php';

	?>
	<div class="container">
		<div class="holder1">
			<?php

			echo '<div  >' . GetCatData($catidbanner)['name'] . ' <i class="icon fas fa-chevron-right"></i>
			';
			foreach ($catsub as $id => $arr) {

				if ($arr['id'] == $catid) {
					$active = "active";
				} else {
					$active = "";
				}
				if ($arr["id"] == 105) {
					echo '<a href="Downloadportfolio.php?&CatId=105" rel="lightbox;height=350;width=480" class="main-title ' . $active . ' ">Download Our Protfolio</a>';
				} else {
					echo '<a href="?page=about&CatId=' . $arr['id'] . '" class="main-title ' . $active . ' ">' . $arr['name'] . ' </a>';
				}
			}
			echo '</div>';
			?>
		</div>
		<div class="holder">

			<div class="title-apply">
				<div class="title"><?php echo GetCatData($catid)['name']; ?></div>
				<div class="item-bar"></div>
			</div>
			<?php if (empty($articles)): ?>

				<div class="desc">
					<?php echo GetCatData($catid)['full-desc']; ?>
				</div>
			<?php else: ?>
				<div class="vmv">
					<div class="item">
						<div class="header">
							<div class="item-title">
								Our Vision
							</div>
						</div>
						<div class="item-desc">
							"Create a world where people work to make a life, not just a living"
						</div>
					</div>
					<div class="item">
						<div class="header">
							<div class="item-title">
								Our Mission
							</div>
						</div>
						<div class="item-desc">
							"Empower people around the world to fulfill dreams by powering on their full potentials"
						</div>
					</div>
					<div class="item">
						<div class="header">
							<div class="item-title">
								Our Values
							</div>
						</div>
						<div class="item-desc">
							<ul>
								<li>Passion</li>
								<li>Professionalism</li>
								<li>Integrity</li>
								<li>Empowerment</li>
								<li>Community</li>
								<li>Hunger to Learn</li>
							</ul>

						</div>
					</div>
				</div>
			<?php endif ?>
		</div>
	</div>
</div>
<?php
$count = 0;
echo '<div id="about-slider" class="about owl-carousel">';
foreach ($articles as $id => $arr) {
	if (sizeof($arr["Media"]) > 0) {
		foreach ($arr["Media"] as $Id => $Arr) {
			echo '<div class="item">
			<div class="img-holder">
			<div class="img" style="background-image: url(\'' . $Arr['image'] . '\');"></div>
			</div></div>';
		}
		$count += 1;
	}
}
echo '</div>';
if ($count == 0) {
	echo '<script>$("#about-slider").hide();</script>';
}
?>
<script>
	$(document).ready(function() {
		$('#about-slider').owlCarousel({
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