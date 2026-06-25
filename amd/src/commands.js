// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Commands helper for the Moodle tiny_textsnippets plugin.
 *
 * @module      tiny_textsnippets/commands
 * @copyright   2026 Abhinav Gandham
 * @license     http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getButtonImage} from 'editor_tiny/utils';
import {get_string as getString} from 'core/str';
import {
    component,
    insertsnippetButtonName,
    insertsnippetMenuItemName,
    icon,
} from './common';
import {displayDialog} from './ui';

/**
 * Handle the action for your plugin.
 * @param {TinyMCE.editor} editor The tinyMCE editor instance.
 */
const handleAction = (editor) => {
    displayDialog(editor);
};

/**
 * Get the setup function for the buttons.
 *
 * This is performed in an async function which ultimately returns the registration function as the
 * Tiny.AddOnManager.Add() function does not support async functions.
 *
 * @returns {function} The registration function to call within the Plugin.add function.
 */
export const getSetup = async() => {
    const [
        insertsnippetButtonNameTitle,
        insertsnippetMenuItemNameTitle,
        buttonImage,
    ] = await Promise.all([
        getString('button_insertsnippet', component),
        getString('menuitem_insertsnippet', component),
        getButtonImage('icon', component),
    ]);

    return (editor) => {
        // Register the Moodle SVG as an icon suitable for use as a TinyMCE toolbar button.
        editor.ui.registry.addIcon(icon, buttonImage.html);

        // Register the insertsnippet Toolbar Button.
        editor.ui.registry.addButton(insertsnippetButtonName, {
            icon,
            tooltip: insertsnippetButtonNameTitle,
            onAction: () => handleAction(editor),
        });

        // Add the insertsnippet Menu Item.
        // This allows it to be added to a standard menu, or a context menu.
        editor.ui.registry.addMenuItem(insertsnippetMenuItemName, {
            icon,
            text: insertsnippetMenuItemNameTitle,
            onAction: () => handleAction(editor),
        });
    };
};
