<?php
// $catid = GetPost("CatId");
// $articles = findArticle($catid, ["Limit" => " limit 0,8"]);
// var_dump(GetCatData($catid));
// var_dump($_POST);
$typeid = GetPost("typename");
$typeArticles = findArticle($typeid);

$membershipid = GetCatSpecial("membershiplevel");
$membershipArticles = findArticle($membershipid);

$certificationid = GetCatSpecial("certification");
$certificationArticles = findArticle($certificationid);

$courseid = GetPost("course");
$coursedata = GetArticleData($courseid);
// var_dump($coursedata);
if (!empty($typeArticles)) {
	$parent = $coursedata["categoryid"];
	$desc = $coursedata["description"];
	if (floor($courseid) > 0) {
		$courseparentdata = GetCatData($parent);
	}
} else {
	$coursedata = GetCatData($courseid);
	$desc = @$coursedata["full-desc"];
	$parent = $courseid;
	if (floor($courseid) > 0) {
		$courseparentdata = GetCatData($parent);
	}
}
?>
<div class="search">
	<div class="container">
		<div class="holder">
			<div class="header">
				<div class="sort">
					<form method="post" action="?page=search-courses">
						<div class="dropdown">
							<div class="select">
								<span>Type Of Course</span>
								<i class="fa fa-chevron-left"></i>
							</div>
							<input type="hidden" name="type">
							<ul class="dropdown-menu">
								<li val="1">Diploma</li>
								<li val="2">Certification</li>
							</ul>
						</div>
						<div class="dropdown">
							<div class="select">
								<span>Category</span>
								<i class="fa fa-chevron-left"></i>
							</div>
							<input type="hidden" name="typename">
							<ul class="dropdown-menu" id="type-name">
							</ul>
						</div>

						<div class="dropdown">
							<div class="select">
								<span>Courses</span>
								<i class="fa fa-chevron-left"></i>
							</div>
							<input type="hidden" name="course">
							<ul class="dropdown-menu" id="courses">
							</ul>
						</div>
						<div class="dropdown">
							<div class="select">
								<span>Membership</span>
								<i class="fa fa-chevron-left"></i>
							</div>
							<input type="hidden" name="certification">
							<ul class="dropdown-menu">
								<?php
								foreach ($membershipArticles as $id => $arr) {
									echo '<li val="' . $id . '">' . $arr["name"] . '</li>';
								}
								?>
							</ul>
						</div>
						<button class="submit">Apply</button>
					</form>
				</div>
				<?php
				if (floor($courseid) > 0) {
					echo '<div class="background" style="background: url(' . $courseparentdata["Img"] . ') no-repeat center;background-size: cover;"></div>';
				} else {
					echo '<div class="empty">No Courses to display</div>';
				}
				?>

			</div>
			<?php if (floor($courseid) > 0) : ?>
				<div class="plan">
					<div class="title-apply">
						<div class="title">
							<?php echo $coursedata['name']; ?>
						</div>

						<?php if ($courseid == $parent) : ?>
							<a href="?page=course-plan&CatId=<?php echo $parent; ?>&s=1" class="apply">
								Apply
							</a>
						<?php else : ?>
							<div>
								
								<a href="?page=course-plan&CatId=<?php echo $parent; ?>&id=<?php echo $courseid; ?>" class="apply">
									Apply
								</a>
								<a href="?page=course-plan&CatId=<?php echo $parent; ?>&id=<?php echo $courseid; ?>&action=details" class="apply">
									Details
								</a>
							</div>
						<?php endif ?>
					</div>
					<div class="item-bar"></div>
					<div class="courses">
						<?php
						echo $desc;
						?>
					</div>
				</div>
				<div class="courses-list">
					<?php
					$catid = GetCatSpecial("diplomas");
					$articles = findCatData(GetCatData($parent)["parent"]);
					foreach ($articles as $id => $arr) {
						echo '
						<a href="?page=diploma-details&CatId=' . $id . '" class="course-item">
						<div class="img-holder">
						<img src="' . $arr["Img"] . '">
						</div>
						<div class="text-holder">
						<div class="title">' . $arr["name"] . '</div>
						</div>
						</a>
						';
					}

					?>
				</div>
			<?php endif ?>
		</div>
	</div>
</div>
<script>
	/*Dropdown Menu*/
	$('.dropdown').click(function() {
		$(this).attr('tabindex', 1).focus();
		$(this).toggleClass('active');
		$(this).find('.dropdown-menu').slideToggle(300);
	});
	$('.dropdown').focusout(function() {
		$(this).removeClass('active');
		$(this).find('.dropdown-menu').slideUp(300);
	});
	$("form").submit(function(e){
		var typename = $("input[name='typename']").val();
		var course = $("input[name='course']").val();
		var type = $("input[name='type']").val();
		if(!type){
			e.preventDefault();
			alert("Please choose course type");
		}
		else if(!typename){
			e.preventDefault();
			alert("Please choose course category");
		}
		else if(!course){
			e.preventDefault();
			alert("Please choose a course");
		}
		
	})
	$('.dropdown .dropdown-menu').on("click", 'li', function() {
		var string = $(this).text();
		$(this).parents('.dropdown').find('span').text(string.substring(0, 33));
		$(this).parents('.dropdown').find('input').attr('value', $(this).attr('val'));

		var type = $(this).parents('.dropdown').find('input').attr('name');
		var $id = $(this).parents('.dropdown').find('input').attr('value');
		switch (type) {
			case 'type': {
				$('#type-name').html("");
				var target = $('#type-name');
				break;
			}
			case 'typename': {
				$('#courses').html("");
				var target = $('#courses');
				break;
			}
		}
		if (type != "course" && type != "certification") {

			$.ajax({
				url: 'get_certifications.php',
				method: 'post',
				data: {
					id: $id,
					type: type
				},

			}).done(function(res) {
				target.append(res);
				console.log(res);
			});
		}
	});


	$('.dropdown-menu').on("click", 'li', function() {
		var input = '<strong>' + $(this).parents('.dropdown').find('input').val() + '</strong>',
		msg = '<span class="msg">Hidden input value: ';
		$('.msg').html(msg + input + '</span>');
	});
</script>