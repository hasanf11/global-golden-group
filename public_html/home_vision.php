<?php
$artid = GetArticleSpecial("vision");
$artdata = GetArticleData($artid);
$media = $artdata["Media"];
$media = array_reverse($media);
?>
<div class="home-vision">
	<div class="container">
		<div class="holder">
			<!-- <div class="title"><?php echo $artdata["name"]; ?></div> -->
			<!-- <div class="subtitle"><?php echo $artdata["sub_title"]; ?></div> -->
			<?php //require_once 'home_upcoming.php'; ?>
			<div class="videos-holder">
				<div class="main-video">
					<?php
					echo '
					<iframe height="100%" width="100%" src="' . $media[1]["src"] . '" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" id="video" allowfullscreen></iframe>
					';
					?>

					<div class="side-videos">
						<?php
						$c = 0;
						foreach ($media as $id => $arr) {
							// var_dump($arr);
							if ($c < 2) {

								if ($arr["filetype"] == 6) {
									echo '
									<div class="video"  data-source="' . $arr["src"] . '">
									<img src="' . $arr["original"] . '">
									<i class="icon fab fa-youtube" data-source="' . $arr["src"] . '"></i>
									</div>
									';
									$c++;
								}
							}
						}
						?>
					</div>
				</div>
				<div class="youtube-button" style="">
					<a href="https://www.youtube.com/channel/UC1VqPOTQzz3rHabKgCcEwLA" target="_blank" class="y-button">
						Youtube Channel
					</a>
				</div>
				<div class="lower-news">
					<?php
					$catid = GetCatSpecial("News");
					$data = findArticle($catid, ["Limit" => " limit 0,3"]);
					?>
					<div class="title">Latest News</div>
					<div class="news-list">
						<?php
						foreach ($data as $id => $arr) {
							echo '
							<a href="?page=bulliten-details&id=' . $id . '" class="news-item">
							<div class="img-holder">
							<img src="' . $arr["Img"] . '">
							</div>
							<div class="text-holder">
							<div class="item-title">' . $arr["name"] . '</div>
						 
							</div>
							 
							</a>
							';
						}
						?>
					</div>
				</div>
			</div>
			<div class="subtitle">
				<?php echo $artdata["description"]; ?>
			</div>
		</div>
	</div>
</div>
<script>
	$(document).ready(function() {
		$(".video").click(function() {
			var src = $(this).attr("data-source");
			$("#video").attr("src", src);
			$('html, body').animate({
				'scrollTop': $(".videos-holder").position().top
			});
		});
	});
</script>