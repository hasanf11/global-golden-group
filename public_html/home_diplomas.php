<?php
$catid = GetCatSpecial("diplomas");
$data = FindCatData($catid);
?>
<div class="home-diplomas">
	<div class="container">
		<div class="holder">
			<div class="title">Our Diplomas</div>
			<div class="diplomas-list">
				<?php
				foreach ($data as $id => $arr) {
					$media = FindMedia($id, 2, " order by mf.pos desc");
					reset($media);
					$first_key = key($media);
					$Img = $media[$first_key]["image"];
					echo '
					<a href="?page=diploma-details&CatId=' . $id . '" class="diploma-item">
					<div class="img-holder">
					<img src="' . $Img . '">
					</div>
					<div class="text-holder">
					<div class="item-title">' . $arr["name"] . '</div>
					</div>
					</a>
					';
				}
				// <div class="more">More details</div>
				?>
			</div>
		</div>
	</div>
</div>