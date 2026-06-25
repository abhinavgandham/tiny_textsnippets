import Ajax from 'core/ajax';

export const getSnippets = () => Ajax.call([{
    methodname: 'local_textsnippets_get_snippets',
    args: {},
}])[0];