/*
Copyright (c) 2003-2011, CKSource - Frederico Knabben. All rights reserved.
For licensing, see LICENSE.html or http://ckeditor.com/license
*/

CKEDITOR.editorConfig = function( config )
{
	// Define changes to default configuration here. For example:
	// config.language = 'fr';
	// config.uiColor = '#AADC6E';
	config.pasteFromWordRemoveStyles = true;
	config.forcePasteAsPlainText = true;

	config.font_defaultLabel = 'Tahoma';
	config.fontSize_defaultLabel = '24px';
	config.resize_enabled = false;
};
