<?php
$catid = GetPost("CatId");
$catidbanner = $catid;
$diplomaid = GetCatSpecial("diplomas");
$diplomasids = array_keys(FindCatData($diplomaid));
$diplomasids = implode(",", $diplomasids);

$additionalid = GetCatSpecial("additional");

$courseid = GetCatSpecial("courses");
$coursesids = array_keys(FindCatData($courseid));
$coursesids = implode(",", $coursesids);

$ids = $diplomasids . "," . $coursesids . "," . $additionalid;
$articles = findArticle($ids, ["Where" => " and upcoming > 0", "Order" => " order by time desc"]);
$id = GetPost("id");
?>

<div class="upcoming-courses">
	<?php
	require_once 'page_banner.php';
	?>
	<div class="container">
		<div class="holder">
			<div class="plan">
				<!-- <div class="title"> -->
				<?php //echo GetCatData($catid)['name']; 
				?>
				<!-- </div> -->
				<!-- <div class="item-bar"></div> -->

				<?php
				if (empty($id) && empty($s)) {
					echo '<div class="courses">';
					foreach ($articles as $id => $arr) {
						$media = FindMedia($id, 1, " order by mf.pos desc");
						reset($media);
						$first_key = key($media);
						$Img = $media[$first_key]["image"];
						$desc = $arr["description"];
						$link = '?page=course-details&CatId=' . $catid . '&id=' . $id . '';
						$applylink = '?page=course-plan&CatId=' . $catid . '&id=' . $id . '';

						if (empty($desc)) {
							$link = '?page=course-plan&CatId=' . $catid . '&id=' . $id . '&action=details';
						}
						echo '
							<div class="course">
							<div class="img-holder">
					        <img src="' . $Img . '">
							</div>
							<div class="name-time">
							<a href="' . $link . '" class="name">
							' . $arr["name"] . '
							<div class="time">
							' . $arr["time"] . '
							</div>
							</a>
							
							<div class="sendbtn">
							<a href="' . $link . '" class="apply">
							Details
							</a>
							<a href="' . $applylink . '" class="apply">
							Apply
							</a>
							</div>
							</div>
							

							</div>
							';
					}
					echo '</div>';
				}
				?>

			</div>
			<!-- 	<div class="courses-list">
				<?php
				$Data = findArticle($catid);

				foreach ($Data as $id => $arr) {
					echo '
					<a href="?page=course-details&id=' . $id . '" class="course-item">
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
			</div> -->


		</div>


	</div>