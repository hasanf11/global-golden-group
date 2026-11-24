<?php 
$catid = GetPost("CatId");
$artid = GetPost("id");

$catidbanner = GetCatData($catid)["id"];

$catdata = GetCatData($catid);

$article = GetArticleData($artid);

$photoid = GetCatSpecial("photo");
$videoid = GetCatSpecial("video");
$pics=0;
$videos=0;
foreach ($article["Media"] as $id => $arr) {
	if($arr["filetype"] == 1){
		$pics++;
	}
	elseif ($arr["filetype"] == 5 || $arr["filetype"] == 6){
		$videos++;
	}
}

// var_dump($catdata);

// $articles = FindCatData($catidbanner,['Limit' => ' limit 0,8']);
// $allArticles = FindCatData($catidbanner);
// var_dump($catData);
?>
<div class="portfolio-details">
	<?php 
	require_once 'page_banner.php';
	?>
<!-- 	<div class="container">
		<div class="holder">
			<div class="title"><?php echo $article["name"]; ?></div>
			<div class="item-bar"></div>
			
		</div>
	</div> -->

	<?php 
			// var_dump($articles[54]["Media"][39]);
	?>
	<div class="container">
		<div class="holder">
			<div class="count">
				<div class="pics">Pictures(<?php echo $pics; ?>) </div> 
				<div class="vids">Videos (<?php echo $videos; ?>)</div>
			</div>
			<div class="images-list">
				<?php 
				$r=0;
				foreach ($article["Media"] as $id => $arr) {
					if($arr["filetype"] == 1){
						echo '
						<a class="image-item" href="'.$arr["image"].'" rel="lightbox[any]">
						<div class="img-holder">
						<img src="'.$arr["image"].'" class="example-image-link">
						</div>
						</a>
						';
						$r++;
					}
				}
				if ($r == 0) {
					echo '
					<script>
					$(".container").hide();
					</script>
					';
				}
				?>
			</div>
		</div>
	</div>
	<div id="portfolio-slider" class="portfolio owl-carousel">
		<?php 
		$c=0;
		foreach ($article["Media"] as $id1 => $arr1) {
			if($arr1["filetype"] == 6){
				echo '
				<div class="item">
				<div class="img-holder">
				<iframe height="100%" width="100%" src="'.$arr1["src"].'" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
				</div>
				</div>
				';
				$c++;
			}
		}
		if ($c == 0) {
			echo '
			<script>
			$("#portfolio-slider").hide();
			</script>
			';
		}
		?>
	</div>
	<script>
		$(document).ready(function(){
			Shadowbox.init({ skipSetup: true }); Shadowbox.setup();
			$('#portfolio-slider').owlCarousel({
				loop: true,
				autoplay: true,
				autoplayTimeout:5000,
				autoplayHoverPause:true,
				rtl: true,
				nav:true,
				dots:false,
				margin:30,
				responsive: {
					0: {
						items: 1,
					},
					1024: {
						items:3,
					}
				}
			});
			$(".pics").click(function () {
				$(".images-list").show();
				$("#portfolio-slider").hide();
			});
			$(".vids").click(function () {
				$("#portfolio-slider").show();
				$(".images-list").hide();
			});
		});
	</script>
</div>

