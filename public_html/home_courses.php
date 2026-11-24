<?php 
$coursesid = GetCatSpecial("courses");
$coursesArticles = FindCatData($coursesid);

$membershipid = GetCatSpecial("membershiplevel");
$membershipArticles = findArticle($membershipid);

$certificationid = GetCatSpecial("certification");
$certificationArticles = findArticle($certificationid);
?>
<div class="home-courses">
	<div class="container">
		<div class="holder">
			<form method="post" action="?page=search-courses">
				<!-- <select class="course" name="type">
					<option value="0" disabled>Type Of Course</option>
					<option value="1">Diploma</option>
					<option value="2">Certification</option>
				</select>
				<select class="course" name="course">
					<option value="0" disabled>Course</option>
					<?php 
					foreach ($coursesArticles as $id => $arr) {
						echo '<option value="'.$id.'">'.$arr["name"].'</option>';
					}
					?>
				</select>
				<select class="certification" name="certification">
					<option value="0" disabled>Certification</option>
				</select>
				<select class="membership" name="membership">
					<option value="0" disabled>Membership</option>
					<?php 
					foreach ($membershipArticles as $id => $arr) {
						echo '<option value="'.$id.'">'.$arr["name"].'</option>';
					}
					?>
					
					
				</select> -->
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
							echo '<li val="'.$id.'">'.$arr["name"].'</li>';
						}
						?>
					</ul>
				</div>
				<button class="submit"><i class="fas fa-search"></i></button>
			</form>
		</div>
	</div>
</div>
<script>
	$(document).ready(function () {
		$(".course").change(function () {
			$id = $(this).val();
			$(".certification").html('<select class="certification" name="certification" required>'
				+'<option value="0">Certification</option></select>');
			if ($id) {
				$.ajax({
					url: 'get_certifications.php',
					method: 'post',
					data: {id:$id},

				}).done(function(res){
					var names = res.split(",");
					// console.log(names);
					names.forEach(function(entry) {
						var sep=entry.indexOf("|");
						var id = entry.substring(0, sep);
						var title = entry.substring(sep+1);
						$(".certification").append('<option value="'+id+'">'+title+'</option>');
					});
				});
			}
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
	});
	/*Dropdown Menu*/
	$('.dropdown').click(function () {
		$(this).attr('tabindex', 1).focus();
		$(this).toggleClass('active');
		$(this).find('.dropdown-menu').slideToggle(300);
	});
	$('.dropdown').focusout(function () {
		$(this).removeClass('active');
		$(this).find('.dropdown-menu').slideUp(300);
	});
	$('.dropdown .dropdown-menu').on("click",'li',function () {
		var string = $(this).text();
		$(this).parents('.dropdown').find('span').text(string.substring(0,33));
		$(this).parents('.dropdown').find('input').attr('value', $(this).attr('val'));

		var type = $(this).parents('.dropdown').find('input').attr('name');
		var $id = $(this).parents('.dropdown').find('input').attr('value');
		switch (type) {
			case 'type':{
				$('#type-name').html("");
				var target = $('#type-name');
				break;
			}
			case 'typename':{
				$('#courses').html("");
				var target = $('#courses');
				break;
			}
		}
		if (type != "course" && type != "certification") {

			$.ajax({
				url: 'get_certifications.php',
				method: 'post',
				data: {id:$id, type:type},

			}).done(function(res){
				target.append(res);
				console.log(res);
			});
		}
	});


	$('.dropdown-menu').on("click",'li',function () {
		var input = '<strong>' + $(this).parents('.dropdown').find('input').val() + '</strong>',
		msg = '<span class="msg">Hidden input value: ';
		$('.msg').html(msg + input + '</span>');
	}); 
</script>