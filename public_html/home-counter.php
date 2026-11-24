<?php
$CatId = GetCatSpecial('HomeCounter');

$CatData = GetCatData($CatId);
// foreach ($CatData as $Id => $Arr) {
// 	$CatData = $Arr;
// 	break;
// }
$Data = FindArticle($CatId, ['Limit' => 'limit 0,4']);
?>
<div id="Barmaja-counter" class="Barmaja-counters" style="background-image: url('<?php echo $CatData['Img']; ?>');">
	<div class="overlay">
		<div class="container">
			<div class="holder section_holder">
				<?php
				foreach ($Data as $Id => $Arr) {
					$add = "";
					if ($Arr["name"] == "EXPERIENCE") {
						$add = " years";
					} else {
						$add = "+";
					}
					echo '<div class="item-holder">
					<div class="item">
					<div class="counter-add">
					<div class="Barmaja-counter js-counter num" data-from="0" data-to="' . strip_tags($Arr['description']) . ' " data-speed="5000" data-refresh-interval="50"></div>
					<div class="num add">' . $add . '</div>
					</div>
					<div class="text">' . $Arr['name'] . '</div>
					</div>
					</div>';
				}
				?>
			</div>
		</div>
	</div>
</div>