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
 * UI helper for the Moodle tiny_textsnippets plugin.
 *
 * @module      tiny_textsnippets/ui
 * @copyright   2026 Abhinav Gandham
 * @license     http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import * as Repository from './repository';
import SnippetModal from './modal';

/**
 * Display the snippet picker dialogue and insert the chosen snippet into the editor.
 *
 * @param {TinyMCE.editor} editor The tinyMCE editor instance.
 */
export const displayDialog = async(editor) => {
    const snippets = await Repository.getSnippets();

    const modal = await SnippetModal.create({
        templateContext: {snippets},
        show: true,
        removeOnClose: true,
    });

    const root = (await modal.getRoot())[0];

    root.querySelectorAll('[data-id]').forEach((item) => {
        const id = parseInt(item.dataset.id, 10);
        const snippet = snippets.find((candidate) => candidate.id === id);
        if (snippet) {
            const text = snippet.content.replace(/<[^>]+>/g, '').trim();
            item.title = text.length > 20 ? `${text.substring(0, 20)}...` : text;
        }
    });

    root.addEventListener('click', (event) => {
        const item = event.target.closest('[data-id]');
        if (!item) {
            return;
        }

        const id = parseInt(item.dataset.id, 10);
        const snippet = snippets.find((candidate) => candidate.id === id);
        if (!snippet) {
            return;
        }

        editor.insertContent(snippet.content);
        modal.destroy();
    });
};