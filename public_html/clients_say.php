<?php
$catid = GetPost("CatId");
$catidbanner = $catid;
$articles = findArticle($catid);
// var_dump(GetCatData($catid));

$catdata1 = GetCatData($catid)['parent'];


$q = "select id, name, pos
from datacategory
where parent = $catdata1  and active =1
order by pos";
$res = SendQuery($q);
$catsub = db_array($q);
?>

<div class="clients-say">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder1">
			<?php

			echo '<div  >' . GetCatData($catdata1)['name'] . ' <i class="icon fas fa-chevron-right"></i>
			';
			foreach ($catsub as $id => $arr) {

				if ($arr['id'] == $catid) {
					$active = "active";
				} else {
					$active = "";
				}
				if ($arr['name'] == 'Our Clients Say') {
					$page = 'clients-say';
				} else {
					$page = 'our-clients';
				}


				echo '<a href="?page=' . $page . '&CatId=' . $arr['id'] . '" class="main-title ' . $active . ' ">' . $arr['name'] . ' </a>
			';
			}
			echo '</div>';
			?>
		</div>
		<div class="holder">
			<div class="plan">
				<div class="title-apply">
					<div class="title">
						<?php echo GetCatData($catid)['name']; ?>
					</div>
					<div class="item-bar"></div>
				</div>

				<?php

				echo '<div class="clients">';
				foreach ($articles as $id => $arr) {
					$smalldesc = getparttext($arr["description"], 70);
					foreach ($arr['Media'] as $id1 => $Arr) {
						if ($Arr['filetype'] != 1) {

							$icon = '<i class="fab fa-youtube icon sub openshadow" shadow-link="course-play.php?Id=' . $id1 . '"></i>';
						} else {
							$icon = '';
						}
					}

					echo '
					<div class="client">
					<div class="img-holder">
					<img src="' . $arr["Img"] . '">
					</div>
					<div class="info">
					<div class="name">
					' . $arr["name"] . '
					</div>
					<div class="subtitle">
					' . $arr["sub_title"] . '
					</div>
					<div class="desc1">
				     ' . $smalldesc . ' etc...
					</div>
					<div class="desc">
					' . $arr["description"] . '
					</div>
				
					<div class="vicon">	<button class="moredetail btn">Read More</button>
					' . $icon . '</div>
					</div>
					</div>
					';
				}
				echo '</div>';
				?>

			</div>
		</div>
	</div>
	<script>
		$(document).ready(function() {
			Shadowbox.init({
				skipSetup: true
			});
			Shadowbox.setup();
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

<script>
	$(document).ready(function() {
		$(".moredetail").click(function() {
			$(this).siblings('.desc').toggleClass('active');
			$(this).siblings('.desc1').toggleClass('active');
		});
	});
</script>