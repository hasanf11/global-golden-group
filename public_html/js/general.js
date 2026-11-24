// open menu
$(document).on('click', '.resp-menu-icon', function () {
	$('header .menu').toggleClass('active');
	$('.site-overlay').toggleClass('active');
	$('body').toggleClass('active');
});

// close menu
$(document).on('click', '.site-overlay', function () {
	$('header .menu').toggleClass('active');
	$('.site-overlay').toggleClass('active');
	$('body').toggleClass('active');
});
var counter = function () {
	$(".js-counter").countTo({
		formatter: function (value, options) {
			return value.toFixed(options.decimals);
		}
	});
};
var counterWayPoint = function () {
	if ($("#Barmaja-counter").length > 0) {
		$("#Barmaja-counter").waypoint(
			function (direction) {
				if (direction === "down" && !$(this.element).hasClass("animated")) {
					setTimeout(counter, 400);
					$(this.element).addClass("animated");
				}
			},
			{ offset: "90%" }
		);
	}
};
counter();
counterWayPoint();
// mobile menu toggle submenu
$(document).on('click', 'header .parent', function (e) {
	if ($(this).hasClass('expand')) {
		$(this).removeClass('expand');
	}
	else {
		$('header .parent').removeClass('expand');
		$(this).addClass('expand');
		$(this).parents('.parent').addClass('expand');
	}
	e.stopPropagation();
});

// Change Media to Slider Thumbnail
$(document).on('click', '.ChangeMedia', function () {
	var $Type = $(this).attr('data-type');
	var $Src = $(this).attr('data-src');
	var $Html;

	switch ($Type) {
		case '1': {
			$Html = '<img src="' + $Src + '" class="img"/>';
			break;
		}
		case '6': {
			$Html = '<div class="img"> <iframe width="100%" height="450" src="' + $Src + '" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe> </div>';
			break;
		}
	}

	$('.art-media').html($Html);
});

// Add or remove items from cart
$(document).on('click', '.AjaxCart', function () {
	var $Btn = $(this);
	var $AjaxType = $(this).attr('data-state');
	var $Id = $(this).attr('data-id');
	var $Cart = $(this).attr('data-cart');
	var $Txt;
	var $BtnState;
	var $Price = {
		new: parseFloat($(this).attr('data-new')),
		old: parseFloat($(this).attr('data-old')),
		disc: parseFloat($(this).attr('data-disc'))
	};

	var $OldPrice = {
		new: parseFloat($('#TotalPrice .new').text()),
		old: parseFloat($('#TotalPrice .save').text()),
		disc: parseFloat($('#TotalPrice .num').text())
	};

	if ($Cart) {
		$(this).parents('.item-holder').slideUp('fast');
		$('#CartItems').text(parseInt($('#CartItems').text()) - 1);
	}

	switch ($AjaxType) {
		case 'Add': {
			$Txt = 'Remove';
			$BtnState = 'Remove';
			break;
		}
		case 'Remove': {
			$Txt = 'Add';
			$BtnState = 'Add';
			break;
		}
	}

	$.ajax({
		url: 'cart-ajax.php',
		method: 'post',
		data: { AjaxType: $AjaxType, Id: $Id },
		dataType: 'JSON',
		error: function (jqXHR, exception) {
			alert(jqXHR.status);
		},
		beforeSend: function () {
			$Btn.attr('disabled', true);
		},
		success: function (res) {
			if (res.login) {
				OpenShadow({ url: 'login.php' });
			}
			else {
				$('#CartNum').text(res.count);
				$Btn.text($Txt);
				$Btn.attr('data-state', $BtnState);

				$('#TotalPrice .new').text(($OldPrice.new - $Price.new).toFixed(2));
				$('#TotalPrice .save').text(($OldPrice.old - $Price.old).toFixed(2));
				$('#TotalPrice .num').text(($OldPrice.disc - $Price.disc).toFixed(2));
			}
		},
		complete: function () {
			$Btn.attr('disabled', false);
		}
	});
});

// Rate Course
$(document).on('click', '.RateCourse', function () {
	var $Id = $(this).attr('data-id');
	var $Rate = $(this).attr('data-rate');
	var $Holder = $(this).parent();
	$.ajax({
		url: 'ajax.php',
		method: 'post',
		dataType: 'JSON',
		data: { AjaxType: 'Rate', Id: $Id, Rate: $Rate },
		error: function (jqXHR, exception) {
			alert(jqXHR.status);
		},
		beforeSend: function () {
			$Holder.attr('disabled', true);
		},
		success: function (res) {
			if (res.res == 1) {
				$('.RateCourse').filter(function () {
					return $(this).attr('data-rate') <= $Rate;
				}).addClass('fill');
				$('#RatingVal').text(res.rating);
				$('#RatingTotal').text(res.total);
			}
			else if (res.res == 2) {
				alert('You have already reviewed this course');
			}
		},
		complete: function () {
			$Holder.attr('disabled', false);
		}
	});
});

// sign up
$(document).on('submit', '#SignUpForm', function (e) {
	e.preventDefault();
	var $Data = new FormData(this);
	$Data.append('AjaxType', 'SignUp');

	var $Btn = $(this).find('.submit');

	if (typeof $Req !== 'undefined' && $Req !== null) {
		$Req.abort();
	}

	$Req = $.ajax({
		url: 'ajax.php',
		method: 'post',
		data: $Data,
		dataType: 'JSON',
		processData: false,
		contentType: false,
		error: function (jqXHR, exception) {
			// alert(jqXHR.status);
		},
		beforeSend: function () {
			$Btn.attr('disabled', true);
		},
		success: function (res) {
			switch (res.ret) {
				case 'used': {
					alert('email in use');
					break;
				}
				case 'created': {
					window.location.reload();
					break;
				}
			}
		},
		complete: function () {
			$Btn.attr('disabled', false);
		}
	});
});

// log in
$(document).on('submit', '#LogInForm', function (e) {
	e.preventDefault();
	var $Data = new FormData(this);
	$Data.append('AjaxType', 'Login');

	var $Btn = $(this).find('.submit');

	if (typeof $Req !== 'undefined' && $Req !== null) {
		$Req.abort();
	}

	$Req = $.ajax({
		url: 'ajax.php',
		method: 'post',
		data: $Data,
		dataType: 'JSON',
		processData: false,
		contentType: false,
		error: function (jqXHR, exception) {
			// alert(jqXHR.status);
		},
		beforeSend: function () {
			$Btn.attr('disabled', true);
		},
		success: function (res) {
			switch (res.ret) {
				case false: {
					alert('wrong email and/or password');
					break;
				}
				default: {
					window.location.reload();
					break;
				}
			}
		},
		complete: function () {
			$Btn.attr('disabled', false);
		}
	});
});

// log out
$(document).on('click', '.Logout', function () {

	var $Btn = $(this);

	if (typeof $Req !== 'undefined' && $Req !== null) {
		$Req.abort();
	}

	$Req = $.ajax({
		url: 'ajax.php',
		method: 'post',
		data: { AjaxType: 'Logout' },
		error: function (jqXHR, exception) {
			// alert(jqXHR.status);
		},
		beforeSend: function () {
			$Btn.attr('disabled', true);
		},
		success: function (res) {
			window.location.reload();
		},
		complete: function () {
			$Btn.attr('disabled', false);
		}
	});
});

// toggle user menu
$(document).on('click', '.UserBtn', function () {
	$(this).parents('.user-profile').find('.user-menu').toggleClass('active');
});
// close user menu
$(document).click(function (e) {
	if (!$(e.target).closest('.user-profile').length) {
		$('.user-menu').removeClass('active');
	}
});

// expand order details
$(document).on('click', '.DetailsBtn', function () {
	$(this).parents('.row').next('.details-holder').stop();
	$(this).parents('.row').next('.details-holder').slideToggle('fast');
});

// checkout cart
$(document).on('click', '.CheckOut', function (e) {
	var $Btn = $(this);

	if (typeof $Req !== 'undefined' && $Req !== null) {
		$Req.abort();
	}
	if ($Items.length == 0) {
		alert("No items to checkout");
	}
	else {
		$Req = $.ajax({
			url: 'ajax.php',
			method: 'post',
			data: { AjaxType: 'Checkout', Items: $Items },
			error: function (jqXHR, exception) {
			},
			beforeSend: function () {
				$Btn.attr('disabled', true);
			},
			success: function (res) {
				window.location.href = "?page=order";
			},
			complete: function () {
				$Btn.attr('disabled', false);
			}
		});
	}
});

// check coupon code
$(document).on('click', '.CheckCoupon', function () {
	var val = $(this).siblings('.input').val();
	var check = $(this).siblings('.check');
	var input = $(this).siblings('.input');
	var priceHolder = $('.checkout .new');
	var price = parseFloat(priceHolder.text());
	var disc = parseFloat(input.attr('data-disc'));

	if (disc) {
		price = parseFloat(price + disc);
	}

	priceHolder.text(price.toFixed(2));

	check.removeClass('ok no');
	check.addClass('fas fa-spin loading');

	$.ajax({
		url: 'ajax.php',
		method: 'post',
		data: { AjaxType: 'CheckCoupon', val },
		dataType: 'JSON',
	})
		.done(function (res) {
			check.removeClass('fas fa-spin loading')
			if (res.type) {
				check.addClass('ok');

				priceHolder.text((price - res.disc).toFixed(2));
				input.attr('data-disc', res.disc)
			}
			else {
				check.addClass('no');
				input.attr('data-disc', '');
			}
		});
});

// change language
function ChangeLang(xLang) {
	$.ajax({
		url: 'ajax.php',
		method: 'post',
		data: { 'AjaxType': 'ChangeLang', 'Id': xLang },
		error: function (jqXHR, exception) {
			alert(jqXHR.status);
		},
		complete: function () {
			window.location.reload();
		}
	});
}

function ReadFile(xFile, xRead) {
	return new Promise((resolve, reject) => {
		var r = new FileReader();

		r.onload = () => {
			resolve(r.result);
		};

		r.onerror = function (ex) {
			console.log(ex);
		};

		r[xRead](xFile);
	});
}

function DataImg(xInput) {
	ReadFile(xInput.files[0], 'readAsDataURL').then((r) => {
		$('.img-changer .img').attr('style', `background-image: url('${r}')`);
	});
}
var welcomeSlides = $('.home-bannerrrrr');

welcomeSlides.owlCarousel({
	items: 1,
	margin: 0,
	loop: true,
	nav: true,
	navText: ['<i class="ti-angle-left"></i>', '<i class="ti-angle-right"></i>'],
	dots: false,
	autoplay: true,
	autoplayTimeout: 5000,
	smartSpeed: 1000
});

welcomeSlides.on('translate.owl.carousel', function () {
	var slideLayer = $("[data-animation]");
	slideLayer.each(function () {
		var anim_name = $(this).data('animation');
		$(this).removeClass('animated ' + anim_name).css('opacity', '0');
	});
});

welcomeSlides.on('translated.owl.carousel', function () {
	var slideLayer = welcomeSlides.find('.owl-item.active').find("[data-animation]");
	slideLayer.each(function () {
		var anim_name = $(this).data('animation');
		$(this).addClass('animated ' + anim_name).css('opacity', '1');
	});
});

$("[data-delay]").each(function () {
	var anim_del = $(this).data('delay');
	$(this).css('animation-delay', anim_del);
});

$("[data-duration]").each(function () {
	var anim_dur = $(this).data('duration');
	$(this).css('animation-duration', anim_dur);
});
$(document).on("click", ".moredetail", function () {
	$(this)
		.parent()
		.siblings(".desc")
		.toggleClass("active");
	$(this)
		.parent()
		.siblings(".desc1")
		.toggleClass("active");
});