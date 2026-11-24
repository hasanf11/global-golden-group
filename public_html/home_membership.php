<?php 
$catid = GetCatSpecial("Membership");
$catdata = GetCatData($catid);
$articles = findArticle($catid);
?>
<div class="home-membership">
	<div class="container">
		<div class="holder">
			<div class="main-img-holder">
				<img src="img/international.png">
			</div>
			<div class="desc"><?php echo $catdata["full-desc"]; ?></div>
			<div class="membership-list">
				<?php 
				foreach ($articles as $id => $arr) {
					$type = "";
					switch ($arr["name"]) {
						case 'Bronze':{
							$type = "bronze";
							break;
						}
						
						case 'Silver':{
							$type = "silver";
							break;
						}

						case 'Gold':{
							$type = "gold";
							break;
						}
					}
					echo '
					<a href="'.$arr["link"].'&id='.$id.'" class="membership-item">
					<div class="img-holder">
					<img src="'.$arr["Img"].'">
					<div class="text-holder">
					<div class="title">'.$arr["sub_title"].'</div>
					<div class="discount">'.$arr["description"].'</div>
					</div>
					</div>
					<button class="subscribe '.$type.'">Subscribe</button>
					</a>
					';
				}
				?>
			</div>
		</div>
	</div>
</div>