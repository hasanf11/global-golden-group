var timeout;

// removes from array this item
function RemoveArray(xArray, xItem) {
	var $Index = xArray.indexOf(xItem);

	if ($Index !== -1) {
		xArray.splice($Index, 1);
	}
}

// contains filter not case sensitive = containsNC
$.extend($.expr[":"], {
	"containsNC": function(elem, i, match, array) {
		return (elem.textContent || elem.innerText || "").toLowerCase().indexOf((match[3] || "").toLowerCase()) >= 0;
	}
});

// exact text match not case sensitive = text
$.extend($.expr[':'], {
	"text": function(el, i, m) {
		var searchText = m[3].toLowerCase();
		var match = $(el).text().toLowerCase().trim().match("^" + searchText + "$")
		return match && match.length > 0;
	}
});

// create array
function SmartArray(xHolder) {
	var arr = xHolder.data('array');
	var $Selected = xHolder.find('.s-item.selected');
	if (arr == null) {
		arr = [];
		$Selected.each(function(){
			var $data = $(this).attr('data-value');
			arr.push($data);
		});
		xHolder.data('array',arr);
	}
}

// show list
function SmartFocus(xHolder) {
	xHolder.addClass('active');
}

// hide list
function SmartBlur(xHolder) {
	var $Multiple = xHolder.attr('s-multiple');
	xHolder.removeClass('active');
	xHolder.find('.s-item').removeClass('active');
	if($Multiple=='true') {
		var $Input = xHolder.find('.s-search');
		$Input.val('');
	}
}

// unmark items
function SmartUnmark(xHolder) {
	var $Items = xHolder.find('.s-item');
	$Items.removeClass('active');
}

// mark item as active 
function SmartMark(xItem) {
	xItem.siblings().removeClass('active');
	xItem.addClass('active');
}

// check if input text is in list
function SmartCheck(xHolder) {
	var $InputVal = xHolder.find('.s-search').val();
	var $Item = $(xHolder.find('.s-item:text("'+$InputVal+'")')[0]);

	return ($Item);
}

// removes selected tag from multiple
function SmartRemove(xTag) {
	$Holder = xTag.parents('.s-search-holder');
	$TagId = xTag.attr('data-value');
	$InputId = $Holder.find('.s-value');
	$Arr = $Holder.data('array');
	RemoveArray($Arr, $TagId);
	$Holder.data('array', $Arr);
	$InputId.val($Arr);
	$Holder.find('.s-item.selected[data-value="'+$TagId+'"]').removeClass('selected');
	xTag.remove();
}

// select item
function SmartSelect(xHolder, xSel=false) {
	var $Multiple = xHolder.attr('s-multiple');
	var $Input = xHolder.find('.s-search');
	var $InputId = xHolder.find('.s-value');

	var $Item;
	if (xSel) {
		$Item = xHolder.find('.s-item[data-value="'+xSel+'"]');
	}
	else {
		$Item = xHolder.find('.s-item.active:visible');
	}

	var $Val = $Item.text();
	var $Id = $Item.attr('data-value');

	if($Multiple=="true") {
		var $Arr = xHolder.data('array');
		if($Item.length == 0) {
			$Item = SmartCheck(xHolder);
			if($Item.length>0) {
				var $Val = $Item.text();
				var $Id = $Item.attr('data-value');
			} 
			else {
				var $Val = $Input.val();
				var $Id = "'"+$Val+"'";
			}
		}
		if($Item.length>0) {
			$Item.addClass('selected');
		}
		if($Arr.indexOf($Id)==-1) {
			var $Tag = '<div class="s-tag" data-value="'+$Id+'">'+$Val+' <div class="s-tag-remove">x</div></div>';

			$Arr.push($Id);
			$InputId.val($Arr);
			$Input.before($Tag);
			$Input.val('');
		}
	}
	else if($Item.length>0) {
		$Input.val($Val);
		$InputId.val($Id);
	}
}

// filter list
function SmartFilter(xHolder, xScroll) {
	var $Input = xHolder.find('.s-search');
	var $Multiple = xHolder.attr('s-multiple');
	var $Ajax = xHolder.attr('s-ajax');
	var $Limit = xHolder.attr('s-ajax-limit');
	var $List = xHolder.find('.s-list');
	var $Value = $Input.val();
	var $Items = xHolder.find('.s-item');
	var $InputId = xHolder.find('.s-value');
	var $Last;

	if(xScroll) {
		$Last = parseInt(xHolder.attr('s-ajax-last'));
	}
	else {
		$Last = 0;
	}

	if($Ajax) {
		$.ajax({
			url:$Ajax,
			data: {'Value':$Value, 'Limit':$Limit, 'Last':$Last},
			method: 'Post',
			error: function() {
				alert('error');
			},
			beforeSend:function() {
				if (!xScroll) {
					$List.html('<div>Loading...</div>');
				}
			},
			success:function(res) {
				if (xScroll) {
					$List.append(res);
				}
				else {	
					$List.html(res);
				}
				$Last+=$Limit;
				xHolder.attr('s-ajax-last',$Last);

				var $Item = SmartCheck(xHolder);
				SmartMark($Item);
				if($Multiple != 'true') {
					if($Item.length>0) {
						var $ItemId = $Item.attr('data-value');
						$InputId.val($ItemId);;
					}
					else {
						$InputId.val();
					}
				}
			},
			complete:function() {

			},
		});
	}
	else {
		$Items.hide();
		$Items.filter(':containsNC("'+$Value+'")').show();

		var $Item = SmartCheck(xHolder);
		SmartMark($Item);
		if($Multiple != 'true') {
			if($Item.length>0) {
				var $ItemId = $Item.attr('data-value');
				$InputId.val($ItemId);
			}
			else {
				$InputId.val($Value);
			}
		}
	}
}

// detect list scroll
function SmartScrollFilter(xHolder) {
	clearTimeout(timeout);

	timeout = setTimeout(function() {
		var $List = xHolder.find('.s-list');
		var $Scroll = true;

		if($List.scrollTop() + $List.innerHeight() >= $List[0].scrollHeight) {
			SmartArray(xHolder);
			SmartFocus(xHolder);
			SmartFilter(xHolder, $Scroll);
		}
	}, 50);
}

$(document).on('click', '.s-search-holder .s-search', function(){
	if( $(this).has(':focus') ){
		
		var $Holder = $(this).parents('.s-search-holder');
		var $Scroll = false;

		SmartArray($Holder);
		SmartFocus($Holder);
		SmartFilter($Holder, $Scroll);
	}
});
$(document).on('blur', '.s-search-holder .s-search', function(){
	var Holder=$(this).parents('.s-search-holder');
	SmartBlur(Holder);
});
$(document).on('mouseover', '.s-search-holder .s-item', function() {
	var $Item = $(this);
	SmartMark($Item);
});
$(document).on('mouseleave', '.s-search-holder .s-list', function(){
	var $Holder = $(this).parents('.s-search-holder');

	SmartUnmark($Holder);
});
$(document).on('mousedown', '.s-search-holder .s-item', function(){
	var $Holder = $(this).parents('.s-search-holder');

	SmartSelect($Holder);
	SmartFilter($Holder);
});
$(document).on('keydown', '.s-search-holder .s-search', function(e){
	var $Holder = $(this).parents('.s-search-holder');
	var $Input = $(this);
	var $InputVal = $Input.val();
	var $List = $Holder.find('.s-list');
	var $Item = $Holder.find('.s-item').filter(':visible');
	var $ActiveItem = $List.find('.active');
	/*console.log(e.keyCode);*/

	switch(e.keyCode) {
		case 40: {
			/*console.log('down');*/
			e.preventDefault();
			$ActiveItem = $ActiveItem.next().filter(':visible');
			if($ActiveItem.length==0) {
				$ActiveItem = $Item.filter(':first');
			}
			SmartMark($ActiveItem);
			SmartFocus($Holder);
			break;
		}
		case 38: {
			/*console.log('up');*/
			e.preventDefault();
			$ActiveItem=$ActiveItem.prev().filter(':visible');
			if($ActiveItem.length==0) {
				$ActiveItem=$Item.filter(':last');
			}
			SmartMark($ActiveItem);
			SmartFocus($Holder);
			break;
		}
		case 27: {
			/*console.log('esc');*/
			e.preventDefault();
			SmartBlur($Holder);
			break;
		}
		case 13: {
			/*console.log('enter');*/
			e.preventDefault();
			if($Holder.hasClass('active')) {
				SmartSelect($Holder);
				SmartFilter($Holder);
				SmartBlur($Holder);
			}
			break;
		}
		case 8: {
			/*console.log('backspace');*/

			if($InputVal=='') {
				var $Tag = $Holder.find('.s-tag:last');
				SmartRemove($Tag);
			}
			break;
		}
		case 32: {
			/*console.log('space');*/
			break;
		}
		case 9: {
			/*console.log('tab');*/
			break;
		}
	}
});
$(document).on('keyup', '.s-search-holder .s-search', function(e){
	if(e.keyCode!=40 && e.keyCode!=38 && e.keyCode!=27 && e.keyCode!=13) {
		var $Holder = $(this).parents('.s-search-holder');

		SmartUnmark($Holder);
		SmartFilter($Holder);
		SmartFocus($Holder);
	}
});
$(document).on('click', '.s-search-holder .s-tag-remove', function(){
	var $Tag = $(this).parents('.s-tag');
	var $Holder = $(this).parents('.s-search-holder');
	SmartArray($Holder);
	SmartRemove($Tag);
});

$(document).on('load','.s-search-holder',function(){
	var $Holder = $(this);
	var $Sel = $(this).attr('s-select');
	if ($Sel) {
		SmartSelect($Holder,$Sel);
	}
});