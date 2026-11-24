function removeImg(xthis){
	
	var k = $('#insertfiles').val().split(',');
	var nid = $(xthis).parent().attr('nid');
	var arr = [];
	for ( var kk in k )
	{
		var k1 = k[kk];
		if ( k1 == nid ) continue;
		
		arr.push(k1);
	}
	
	$(xthis).parent().parent().remove();
	$('#insertfiles').val(arr.join(","));
}

function disableBtn() {
	logBtn=$('#addBtn');;
	//logBtn.html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw"></i>');
	logBtn.attr('disabled','disabled');
}

function popUpWindow(page, vwidth, vheight) {
	if(typeof(vheight)==='undefined') vheight = '';
	if(typeof(vwidth)==='undefined') vwidth = '';
	
	Shadowbox.open(
	{
		content:page,
		player:"iframe", //html
		height:vheight,
		width:vwidth     
	});
}

function popUpHTML(page, vwidth, vheight) {
	if(typeof(vheight)==='undefined') vheight = '';
	if(typeof(vwidth)==='undefined') vwidth = '';
	
	Shadowbox.open(
	{
		content:page,
		player:"html",
		height:vheight,
		width:vwidth     
	});
}

function insertMediaFiles(pid, allid,divid) {
	$.ajax({url:'media_manager/insertfiles.php?allid='+allid+'&p='+pid
		, error: function()
		{
			document.getElementById(divid).innerHTML='#Err';
		}
		, beforeSend:function()
		{
			document.getElementById(divid).innerHTML='<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>';
		}
		, success:function(result)
		{
			parent.document.getElementById(divid).innerHTML=result;
			parent.Shadowbox.init({ skipSetup: true }); parent.Shadowbox.setup(); 
		}
		, complete:function()
		{
			//
		}
	});
}

function loadAjaxPage(url, loading, target) {
	if(typeof(loading)==='undefined') loading = '';
	if(typeof(target)==='undefined') target = '';
	
	$.ajax({url:url
		,cache:false
		,dataType:'json'
		, error: function()
		{
			$(target).html('Error...');
		}
		, beforeSend:function()
		{
			if(loading!='')
			{
				$(loading).show();
				$(loading).html('<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>');
			}
		}
		, success:function(result)
		{
			if(target!='')
			{
				$(loading).hide();
				$(target).show();
			}
			
			if(target=='')
			{
				target=loading;
			}
			
			if(target!='')
			{
				$(target).html(result['result']);
			}
		}
		, complete:function()
		{
		}
	});
}

function activateITEM(filename,itemID, sVALUE, func) {
	
	if(sVALUE==true)
		sVALUE0=1;
	else if(sVALUE==false)
		sVALUE0=0;
	else
		sVALUE0=sVALUE; 
	
	$.ajax({url:filename+'?itemID='+itemID+'&sVALUE='+sVALUE0+"&func="+func
		, error: function()
		{
			new Messi('Process failed, Please inform the admin about this failure', {modal:true,autoclose:autoCLOSEtime});
		}
		, beforeSend:function()
		{
			document.getElementById('absoluteDIV').style.display='block';
			document.getElementById('absoluteDIV').innerHTML='<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>';
		}
		, success:function(result)
		{
			
		}
		, complete:function()
		{
			//parent.$('.getSort')
			document.getElementById('absoluteDIV').style.display='none';
			document.getElementById('absoluteDIV').innerHTML='';
		}
	});
}

function deleteITEM(filename,itemID,func="") {
	var r=confirm("Are you sure?");
	if(r==true)
	{
		$.ajax({url:filename+'?itemID='+itemID+"&func="+func
			
			, error: function()
			{
				
			}
			, beforeSend:function()
			{
				top.document.getElementById('absoluteDIV').style.display='block';
				top.document.getElementById('absoluteDIV').innerHTML='<i class="fa fa-spinner fa-spin fa-pulse fa-fw" style="width:100%; text-align:center;"></i>';
			}
			, success:function(result)
			{
				var arr_attr=[];
				if ( itemID.length != undefined ) arr_attr = itemID.split(',');
				
				if(result.match(/failed/)==null)
				{
					kkk.ajax.reload( null, false );
				}
				else
					alert("Operation Failed: "+result);
				
				top.document.getElementById('absoluteDIV').style.display='none';
				top.document.getElementById('absoluteDIV').innerHTML='';
			}
			, complete:function()
			{
				top.document.getElementById('absoluteDIV').style.display='none';
				top.document.getElementById('absoluteDIV').innerHTML='';
			}
		});
	}
}
