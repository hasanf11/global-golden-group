/**
	* jQuery Editable Select
	* Indri Muska <indrimuska@gmail.com>
	*
	* Source on GitHub @ https://github.com/indrimuska/jquery-editable-select
*/

+(function($) {
    // jQuery Editable Select
    EditableSelect = function(select, options)
	{
        var that = this;
		
        this.options = options;
        this.$select = $(select);
        this.$input = $('<input type="text" autocomplete="off">');
        this.$list = $('<ul class="es-list">');
        this.utility = new EditableSelectUtility(this);
		
        if (['focus', 'manual'].indexOf(this.options.trigger) < 0) this.options.trigger = 'focus';
        if (['default', 'fade', 'slide'].indexOf(this.options.effects) < 0) this.options.effects = 'default';
        if (isNaN(this.options.duration) && ['fast', 'slow'].indexOf(this.options.duration) < 0) this.options.duration = 'fast';
		
        // create text input
        this.$select.replaceWith(this.$input);
        this.$list.appendTo(this.options.appendTo || this.$input.parent());
		
        // initalization
        this.utility.initialize();
        this.utility.initializeList();
        this.utility.initializeInput();
        this.utility.trigger('created');
	}
	
    EditableSelect.DEFAULTS =
	{
        filter: true,
        effects: 'default',
        duration: 'fast',
        trigger: 'focus', // 'manual', //
		append: false
	};
	
    EditableSelect.prototype.filter = function()
	{
        var hiddens = 0;
        var search = this.$input.val().toLowerCase();
		
        this.$list.find('li[append]').removeClass('es-visible').hide();
        this.$list.find('li:not([append])').addClass('es-visible').show();
        if (this.options.filter)
		{
            hiddens = this.$list.find('li').filter(function(i, li)
			{return $(li).text().toLowerCase().indexOf(search) < 0;})
			.hide().removeClass('es-visible').length;
			
            if ( this.$list.find('li').length == hiddens-1 ) this.hide();
		}
		
		if (this.options.append)
		{
			var havSearch = this.$list.find('li:not([append])').filter( function(){ return $(this).text().toLowerCase() === search; } )
			var havOption = havSearch.length > 0;
			
			if ( ( ! havOption) && search.length > 0)
			{
				var append = this.$list.find('li[append]');
				append.html("Add '"+this.$input.val().trim()+"'")
				append.addClass('es-visible').show();
				$(this.$list[0]).scrollTop(0);
			}
		}
		
	};
	
    EditableSelect.prototype.show = function()
	{
        this.$list.css({
            top: this.$input.position().top + this.$input.outerHeight() - 1,
            left: this.$input.position().left,
			width: this.$input.outerWidth()
		});
		
        if (!this.$list.is(':visible') && this.$list.find('li.es-visible').length > 0) {
            var fns = {
                default: 'show',
                fade: 'fadeIn',
                slide: 'slideDown'
			};
            var fn = fns[this.options.effects];
			
            this.utility.trigger('show');
            this.$input.addClass('open');
            this.$list[fn](this.options.duration, $.proxy(this.utility.trigger, this.utility, 'shown'));
		}
	};
	
    EditableSelect.prototype.hide = function()
	{
        var fns = {
            default: 'hide',
            fade: 'fadeOut',
            slide: 'slideUp'
		};
        var fn = fns[this.options.effects];
		
        this.utility.trigger('hide');
        this.$input.removeClass('open');
        this.$list[fn](this.options.duration, $.proxy(this.utility.trigger, this.utility, 'hidden'));
	};
	
	EditableSelect.prototype.Selected=null;
	
    EditableSelect.prototype.select = function($li)
	{
		
		if ($li == null)
		{
			if (this.Selected != null) return this.utility.trigger('select', this.Selected, this);
			
			return;
		} 
		
        if (!this.$list.has($li) || !$li.is('li.es-visible:not([disabled])')) return;
		
        if (this.options.filter) this.hide();
        this.filter();
		
		if ( $li.attr('append') == null)
		{
			lival = ( $li.is('[v1]') ? $li.attr("v1") : $li.val() );
			this.Selected = $li;
			this.$input.val($li.text());
			this.$input.attr("option_value", lival);
			this.utility.trigger('select', $li, this);
		}
		else
		{
			$li.text(this.$input.val());
			this.utility.trigger('append', $li, this);
		}
	};
	
    EditableSelect.prototype.add = function(text, index, attrs, data)
	{
        var $li = $('<li>').html(text);
        var $option = $('<option>').text(text);
        var last = this.$list.find('li').length;
		
        if (isNaN(index))
		index = last;
        else
		index = Math.min(Math.max(0, index), last);
        if (index == 0) {
            this.$list.prepend($li);
            this.$select.prepend($option);
		}
		else
		{
            this.$list.find('li').eq(index - 1).after($li);
            this.$select.find('option').eq(index - 1).after($option);
		}
        this.utility.setAttributes($li, attrs, data);
        this.utility.setAttributes($option, attrs, data);
        this.filter();
	};
	
    EditableSelect.prototype.remove = function(index)
	{
        var last = this.$list.find('li').length;
		
        if (isNaN(index))
		index = last;
        else
		index = Math.min(Math.max(0, index), last - 1);
        this.$list.find('li').eq(index).remove();
        this.$select.find('option').eq(index).remove();
        this.filter();
	};
	
    EditableSelect.prototype.clear = function()
	{
        this.$list.find('li').remove();
        this.$select.find('option').remove();
        this.filter();
	};
	
    EditableSelect.prototype.destroy = function()
	{
        this.$list.off('mousemove mousedown mouseup');
        this.$input.off('focus blur input keydown');
        this.$input.replaceWith(this.$select);
        this.$list.remove();
        this.$select.removeData('editable-select');
	};
	
    // Utility
    EditableSelectUtility = function(es)
	{
        this.es = es;
	}
	
    EditableSelectUtility.prototype.initialize = function()
	{
        var that = this;
        that.setAttributes(that.es.$input, that.es.$select[0].attributes, that.es.$select.data());
        that.es.$input.addClass('es-input').data('editable-select', that.es);
		if (that.es.options.append)
		{
			that.es.add("Add", 0, {0:{name: "append", value: "append"}});
			that.es.$list.find("li[append]").remove();
		}
		
        that.es.$select.find('option').each(function(i, option)
		{
            var $option = $(option); //.remove();
            that.es.add($option.text(), i, option.attributes, $option.data());
            var nnn = $(option.outerHTML);
            if ( nnn.prop('selected') )
			{
				that.es.$input.val($option.text());
				that.es.$input.attr("option_value", $option.val());
				that.es.Selected = that.es.$list.find("[value='"+$option.val()+"']")
			}
			
		});
		that.es.$select.find('option').remove();
		
        that.es.filter();
		
		$(document).on('submit', that, function()
		{
			var $input = $(this).find(".es-input");
			$input.each (function (i,e)
			{
				$e = $(e);
				$e.val( $e.attr("option_value") );
			});
			
		});
	};
	
    EditableSelectUtility.prototype.initializeList = function()
	{
        var that = this;
        that.es.$list.on('mousemove', 'li:not([disabled])', function() {
            that.es.$list.find('.selected').removeClass('selected');
            $(this).addClass('selected');
			}).on('mousedown', 'li', function(e) {
            if ($(this).is('[disabled]'))
			e.preventDefault();
            else
			that.es.select($(this));
			}).on('mouseup', function() {
            that.es.$list.find('li.selected').removeClass('selected');
		});
	};
	
    EditableSelectUtility.prototype.initializeInput = function()
	{
        var that = this;
        switch (this.es.options.trigger) {
			default:
			case 'focus':
            that.es.$input.on('focus', $.proxy(that.es.show, that.es)).on('blur', $.proxy(that.es.hide, that.es));
            break;
			case 'manual':
            break;
		}
		
        that.es.$input.on('input keydown', function(e) {
			that.es.options.filter=true;
			
            switch (e.keyCode) {
				case 38:
                // Up
                var visibles = that.es.$list.find('li.es-visible:not([disabled])');
                var selectedIndex = visibles.index(visibles.filter('li.selected'));
                that.highlight(selectedIndex - 1);
                e.preventDefault();
                break;
				case 40:
                // Down
                var visibles = that.es.$list.find('li.es-visible:not([disabled])');
                var selectedIndex = visibles.index(visibles.filter('li.selected'));
                that.highlight(selectedIndex + 1);
                e.preventDefault();
                break;
				case 13:
                // Enter
                if (that.es.$list.is(':visible')) {
                    that.es.select(that.es.$list.find('li.selected'));
                    e.preventDefault();
				}
                break;
				case 9:
                // Tab
				case 27:
                // Esc
                that.es.hide();
                break;
				default:
                that.es.filter();
                that.highlight(0);
                break;
			}
		});
		
	};
	
    EditableSelectUtility.prototype.highlight = function(index)
	{
        var that = this;
        that.es.show();
        setTimeout(function() {
            var visibles = that.es.$list.find('li.es-visible');
            var oldSelected = that.es.$list.find('li.selected').removeClass('selected');
            var oldSelectedIndex = visibles.index(oldSelected);
			
            if (visibles.length > 0) {
                var selectedIndex = (visibles.length + index) % visibles.length;
                var selected = visibles.eq(selectedIndex);
                var top = selected.position().top;
				
                selected.addClass('selected');
                if (selectedIndex < oldSelectedIndex && top < 0)
				that.es.$list.scrollTop(that.es.$list.scrollTop() + top);
                if (selectedIndex > oldSelectedIndex && top + selected.outerHeight() > that.es.$list.outerHeight())
				that.es.$list.scrollTop(that.es.$list.scrollTop() + selected.outerHeight() + 2 * (top - that.es.$list.outerHeight()));
			}
		});
	};
	
    EditableSelectUtility.prototype.setAttributes = function($element, attrs, data)
	{
        $.each(attrs || {}, function(i, attr) {
        	if (attr.name != "(this)'" ) 
            $element.attr(attr.name, attr.value);
		});
        $element.data(data);
	};
	
    EditableSelectUtility.prototype.trigger = function(event, item, that)
	{
		if (event == 'show')
		{
			this.es.options.filter=false;
			this.es.filter();
		}
		
		if (event == 'select')
		{
			if ( item.attr('append') != null )
			{
				event = "append";			
			}
		}
		
        var params = Array.prototype.slice.call(arguments, 1);
        var args = [event + '.editable-select'];
        args.push(params);
        this.es.$select.trigger.apply(this.es.$select, args);
        this.es.$input.trigger.apply(this.es.$input, args);
	};
	
    // Plugin
    Plugin = function(option)
	{
        var args = Array.prototype.slice.call(arguments, 1);
        return this.each(function()
		{
            var $this = $(this);
            var data = $this.data('editable-select');
            var options = $.extend({}, EditableSelect.DEFAULTS, $this.data(), typeof option == 'object' && option);
			
            if (!data)
			{
				data = new EditableSelect(this,options);
				$this.data('editable-select', data);
			}
            if (typeof option == 'string')
			data[option].apply(data, args);
		});
		
	}
	
    $.fn.editableSelect = Plugin;
    $.fn.editableSelect.Constructor = EditableSelect;
	
})(jQuery);

