<?php
// $catid = GetCatSpecial("OurBulliten");
$diplomaid = GetCatSpecial("diplomas");
$diplomasids = array_keys(FindCatData($diplomaid));
$diplomasids = implode(",", $diplomasids);

$courseid = GetCatSpecial("courses");
$coursesids = array_keys(FindCatData($courseid));
$coursesids = implode(",", $coursesids);

$additionalid = GetCatSpecial("additional");

$ids = $diplomasids . "," . $coursesids . ',' . $additionalid;
$data = findArticle($ids, ["Where" => " and upcoming > 0", "Order" => " order by time asc", "Limit" => " limit 0,3"]);
// $data = findarticle($catid, ["Limit" => " limit 0,3"]);
?>
<div class="home-upcoming">
	<div class="container">
		<div class="holder">
			<div class="title">Offline Courses</div>
			<a href="?page=upcoming-courses&CatId=83" class="see-all">See All</a>
			<div class="upcoming-list">
				<?php
				foreach ($data as $id => $arr) {
					$media1 = FindMedia($id, 1, " order by mf.pos desc");
					reset($media1);
					$first_key = key($media1);
					$Img = $media1[$first_key]["image"];
					$desc = $arr["description"];
					$link = '?page=course-details&CatId=83&id=' . $id . '';
					if (empty($desc)) {
						$link = '?page=course-plan&CatId=83&id=' . $id . '&action=details';
					}
					echo '
					<a href="' . $link . '" class="upcoming-item">
					<div class="img-holder">
					<img src="' . $Img . '">
					</div>
					<div class="text-holder">
					<div class="item-title">' . $arr["name"] . '</div>
					<div class="item-time">starts in: ' . $arr["time"] . '</div>
					</div>
					<button class="more">Read More</button>
					</a>
					';
				}
				?>
			</div>
		</div>
	</div>
</div>