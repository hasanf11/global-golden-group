$(document).on('click','.openshadow',function(){
	var link = $(this).attr('shadow-link');

	OpenShadow({url:link});
});
$(document).on('click','.shadow-box .close-shadow',function(){
	CloseShadow();
});

function OpenShadow(x={}) {
	var y = {
		url : '#'
	}

	for(var k in x) {
		y[k] = x[k];
	}

	if (y.url) {
		$('.shadow-box').addClass('show');
		// $('body').css('overflow','hidden');

		$.ajax({url:y.url
			, error: function()
			{
				alert('error');
			}
			, beforeSend:function()
			{
				$('.shadow-box .box-holder').html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw loading" style="width:100%; text-align:center;"></i>');
			}
			, success:function(result)
			{
				$('.shadow-box .box-holder').html(result);
			}
			, complete:function()
			{

			}
		});
	}
}

function CloseShadow() {
	$('.shadow-box').removeClass('show');
	// $('body').css('overflow','auto');
	$('.shadow-box .box-holder').html('');
}
